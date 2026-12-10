$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$config = Get-Content -Raw -LiteralPath (Join-Path $root 'src\config.json') | ConvertFrom-Json
$bitmap = [System.Drawing.Bitmap]::new(1200, 630)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$brushes = @{
    Background = [System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml('#10263e'))
    Accent = [System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml('#8edbe0'))
    Text = [System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml('#f4f8fc'))
    Muted = [System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml('#d3deea'))
}
$fonts = @{
    Name = [System.Drawing.Font]::new('Segoe UI', 76, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
    Headline = [System.Drawing.Font]::new('Segoe UI', 42, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
    Detail = [System.Drawing.Font]::new('Segoe UI', 26, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
    Label = [System.Drawing.Font]::new('Segoe UI', 20, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
}

try {
    $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
    $graphics.FillRectangle($brushes.Background, 0, 0, 1200, 630)
    $graphics.FillRectangle($brushes.Accent, 72, 66, 72, 6)
    $graphics.DrawString('SEARCH & DISTRIBUTED SYSTEMS', $fonts.Label, $brushes.Accent, 72, 98)
    $graphics.DrawString($config.DISPLAYNAME, $fonts.Name, $brushes.Text, 66, 160)
    $graphics.DrawString($config.PROFILE.headline, $fonts.Headline, $brushes.Accent, [System.Drawing.RectangleF]::new(72, 282, 1056, 140))
    $graphics.DrawString($config.PROFILE.role, $fonts.Detail, $brushes.Muted, 72, 452)
    $graphics.FillRectangle($brushes.Accent, 72, 522, 1056, 1)
    $graphics.DrawString('devanshdalal.github.io', $fonts.Label, $brushes.Text, 72, 554)
    $output = Join-Path $root 'public\social-preview.png'
    $bitmap.Save($output, [System.Drawing.Imaging.ImageFormat]::Png)
    Write-Output "Generated 1200 x 630 social preview: $output"
}
finally {
    foreach ($resource in (@($graphics, $bitmap) + @($fonts.Values) + @($brushes.Values))) {
        $resource.Dispose()
    }
}
