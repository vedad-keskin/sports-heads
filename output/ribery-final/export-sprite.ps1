$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$source = [Drawing.Bitmap]::FromFile((Join-Path $PSScriptRoot 'generated-source.png'))
$sprite = New-Object Drawing.Bitmap 50, 50
# Original 270 palette, plus the tooth and scar colors from original 262.
$palette = @('FDDDAE','292323','EDAC78','000000','BF1508','6D6868','735835','F5FBF7','D38D55') | ForEach-Object { [Drawing.ColorTranslator]::FromHtml("#$_") }
# Solid artwork bounds in this generated source; fit into the original 46px head height.
$crop = [Drawing.Rectangle]::new(186, 123, 819, 1010)
$width = [int][Math]::Round($crop.Width * 46 / $crop.Height)
$left = [int][Math]::Floor((50 - $width) / 2)
for ($y = 0; $y -lt 46; $y++) {
    for ($x = 0; $x -lt $width; $x++) {
        $sx = $crop.X + [int][Math]::Floor(($x + 0.5) * $crop.Width / $width)
        $sy = $crop.Y + [int][Math]::Floor(($y + 0.5) * $crop.Height / 46)
        $pixel = $source.GetPixel($sx, $sy)
        if ($pixel.A -lt 200) { continue }
        $distance = [double]::PositiveInfinity
        foreach ($color in $palette) {
            $delta = [Math]::Pow($pixel.R - $color.R, 2) + [Math]::Pow($pixel.G - $color.G, 2) + [Math]::Pow($pixel.B - $color.B, 2)
            if ($delta -lt $distance) { $distance = $delta; $nearest = $color }
        }
        $sprite.SetPixel($left + $x, $y, $nearest)
    }
}
# Recolor existing dark edge pixels; never expand the silhouette into the face.
$mask = $sprite.Clone()
for ($y = 0; $y -lt 50; $y++) {
    for ($x = 0; $x -lt 50; $x++) {
        if ($mask.GetPixel($x, $y).ToArgb() -ne [Drawing.ColorTranslator]::FromHtml('#292323').ToArgb()) { continue }
        $edge = $x -eq 0 -or $x -eq 49 -or $y -eq 0 -or $y -eq 49
        foreach ($offset in @(@(-1,0), @(1,0), @(0,-1), @(0,1))) {
            $nx = $x + $offset[0]; $ny = $y + $offset[1]
            if ($nx -ge 0 -and $nx -lt 50 -and $ny -ge 0 -and $ny -lt 50 -and $mask.GetPixel($nx, $ny).A -eq 0) { $edge = $true }
        }
        if ($edge) { $sprite.SetPixel($x, $y, [Drawing.Color]::Black) }
    }
}
$sprite.Save((Join-Path $PSScriptRoot 'ribery-50x50.png'), [Drawing.Imaging.ImageFormat]::Png)
$preview = New-Object Drawing.Bitmap 500, 500
$graphics = [Drawing.Graphics]::FromImage($preview)
$graphics.Clear([Drawing.Color]::FromArgb(230, 235, 229))
$graphics.InterpolationMode = [Drawing.Drawing2D.InterpolationMode]::NearestNeighbor
$graphics.PixelOffsetMode = [Drawing.Drawing2D.PixelOffsetMode]::Half
$graphics.DrawImage($sprite, [Drawing.Rectangle]::new(0, 0, 500, 500), 0, 0, 50, 50, [Drawing.GraphicsUnit]::Pixel)
$preview.Save((Join-Path $PSScriptRoot 'ribery-preview-10x.png'), [Drawing.Imaging.ImageFormat]::Png)
$colors = New-Object 'System.Collections.Generic.HashSet[int]'
for ($y = 0; $y -lt 50; $y++) {
    for ($x = 0; $x -lt 50; $x++) {
        $pixel = $sprite.GetPixel($x, $y)
        $original = $mask.GetPixel($x, $y)
        if ($original.A -ne $pixel.A) { throw 'Outline expanded the silhouette' }
        if ($original.ToArgb() -ne $pixel.ToArgb() -and ($original.ToArgb() -ne [Drawing.ColorTranslator]::FromHtml('#292323').ToArgb() -or $pixel.ToArgb() -ne [Drawing.Color]::Black.ToArgb())) { throw 'Outline changed a face pixel' }
        if ($pixel.A -notin 0, 255) { throw 'Unexpected partial transparency' }
        if ($pixel.A -eq 255) { [void]$colors.Add($pixel.ToArgb()) }
    }
}
if ($sprite.Width -ne 50 -or $sprite.Height -ne 50 -or $colors.Count -gt 9 -or $colors.Count -lt 7) { throw 'Sprite dimensions or palette check failed' }
Write-Output "Verified: 50x50 pixels; $($colors.Count) opaque colors; transparent background."
$graphics.Dispose()
$preview.Dispose()
$sprite.Dispose()
$source.Dispose()
$mask.Dispose()
