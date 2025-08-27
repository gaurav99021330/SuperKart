@echo off
echo === Today's Deals Admin Test Script ===
echo.

echo 1. Testing backend connection...
curl -s -o nul -w "%%{http_code}" http://localhost:9090/api/v1/products/all > temp_status.txt
set /p status=<temp_status.txt
if %status%==200 (
    echo ✅ Backend is running ^(Status: %status%^)
) else (
    echo ❌ Backend is not responding ^(Status: %status%^)
    del temp_status.txt
    pause
    exit /b 1
)
del temp_status.txt

echo.
echo 2. Testing products endpoint...
curl -s http://localhost:9090/api/v1/products/all | find /c """id""" > temp_count.txt
set /p product_count=<temp_count.txt
echo Found %product_count% products
del temp_count.txt

echo.
echo 3. Testing today's deals endpoint...
curl -s http://localhost:9090/api/v1/products/todays-deals | find /c """id""" > temp_deals.txt
set /p deals_count=<temp_deals.txt
echo Found %deals_count% deals
del temp_deals.txt

echo.
echo 4. Frontend status...
curl -s -o nul -w "%%{http_code}" http://localhost:5180 > temp_frontend.txt
set /p frontend_status=<temp_frontend.txt
if %frontend_status%==200 (
    echo ✅ Frontend is running on http://localhost:5180
) else (
    echo ❌ Frontend is not responding ^(Status: %frontend_status%^)
)
del temp_frontend.txt

echo.
echo === Admin URL: http://localhost:5180/admin/todays-deals ===
echo === Make sure you're logged in as admin ===
echo.
pause
