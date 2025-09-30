# PowerShell script to update all HTML files with external CSS/JS and components

$htmlFiles = @(
    "contact.html",
    "academicPro.html", 
    "lMasters.html",
    "diploma.html",
    "certificate.html",
    "news.html",
    "admissionReq.html",
    "admissionList.html",
    "clweek.html",
    "retreat.html",
    "userLogin.html"
)

foreach ($file in $htmlFiles) {
    Write-Host "Updating $file..."
    
    # Read the file content
    $content = Get-Content $file -Raw
    
    # Update head section - remove Tailwind config and add external CSS
    $content = $content -replace '<script src="https://cdn\.tailwindcss\.com"></script>\s*<script>[\s\S]*?</script>', '<link rel="stylesheet" href="assets/css/styles.css">'
    
    # Update body class
    $content = $content -replace '<body[^>]*>', '<body>'
    
    # Replace navigation section with header placeholder
    $content = $content -replace '(?s)<!-- Navigation -->.*?</nav>', '    <!-- Header Placeholder -->
    <div id="header-placeholder"></div>'
    
    # Replace footer section with footer placeholder and external scripts
    $content = $content -replace '(?s)<!-- Footer -->.*?</footer>\s*<script>.*?</script>', '    <!-- Footer Placeholder -->
    <div id="footer-placeholder"></div>

    <!-- External Scripts -->
    <script src="assets/js/components.js"></script>
    <script src="assets/js/main.js"></script>'
    
    # Write the updated content back to the file
    Set-Content -Path $file -Value $content -Encoding UTF8
    
    Write-Host "$file updated successfully!"
}

Write-Host "All HTML files have been updated!"