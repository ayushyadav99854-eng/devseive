# SkyFlow Local Web Server
# Serves the MLOPS workspace files on http://localhost:8080

$port = 8080
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")

try {
    $listener.Start()
    Write-Host "Server successfully started on http://localhost:$port/"
    Write-Host "Press Ctrl+C in this terminal to stop the server."
    
    # Launch browser automatically
    Start-Process "http://localhost:$port/"
} catch {
    Write-Host "Failed to start listener on port $port. Check if port is already in use or run as administrator."
    Write-Host $_
    Exit 1
}

# Serve requests
while ($listener.IsListening) {
    try {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        
        $localPath = $request.Url.LocalPath
        if ($localPath -eq "/") {
            $localPath = "/index.html"
        }
        
        # Build path to file in workspace
        $filePath = Join-Path "c:\MLOPS" $localPath.TrimStart('/')
        
        if (Test-Path $filePath -PathType Leaf) {
            # Read bytes directly so we handle binary and text files properly
            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            
            # Identify MIME Type
            $extension = [System.IO.Path]::GetExtension($filePath).ToLower()
            $contentType = switch ($extension) {
                ".html" { "text/html; charset=utf-8" }
                ".css"  { "text/css; charset=utf-8" }
                ".js"   { "application/javascript; charset=utf-8" }
                ".png"  { "image/png" }
                ".jpg"  { "image/jpeg" }
                ".svg"  { "image/svg+xml" }
                ".json" { "application/json; charset=utf-8" }
                default { "application/octet-stream" }
            }
            
            $response.AddHeader("Cache-Control", "no-cache, no-store, must-revalidate")
            $response.AddHeader("Pragma", "no-cache")
            $response.AddHeader("Expires", "0")
            $response.ContentType = $contentType
            $response.ContentLength64 = $bytes.Length
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            # File Not Found
            $response.StatusCode = 404
            $errText = "<h3>404 Not Found</h3><p>File '$localPath' was not found on the local server.</p>"
            $errBytes = [System.Text.Encoding]::UTF8.GetBytes($errText)
            $response.ContentType = "text/html; charset=utf-8"
            $response.ContentLength64 = $errBytes.Length
            $response.OutputStream.Write($errBytes, 0, $errBytes.Length)
        }
        $response.Close()
    } catch {
        # Log error but keep listening
        Write-Host "Error serving request: $_"
    }
}
