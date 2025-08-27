# Today's Deals Admin Guide ₹

## Overview
The Today's Deals Admin interface allows administrators to manage which products appear in the Today's Deals section with custom discount percentages. All prices are displayed in Indian Rupees (₹).

## Quick Setup
✅ **FIXED ISSUES:**
1. Currency changed from $ to ₹ throughout the application
2. API endpoint corrected to `/product/{id}/update`
3. Image fallback handling added
4. Console logging added for debugging
5. Data type conversion fixed for backend compatibility

## Accessing the Admin Panel
1. Login as admin user
2. Navigate to: `http://localhost:5180/admin/todays-deals`
3. Or click "Admin Panel" → "Manage Today's Deals"

## Features

### Adding Products to Today's Deals
1. Click the "Add Product to Deals" button
2. Search for products using the search bar
3. Select a product from the list
4. Set the original price (defaults to current product price)
5. Set the discount percentage (1-100%)
6. Review the deal preview showing:
   - Original price
   - Discount percentage
   - Final sale price
   - Customer savings amount
7. Click "Add to Deals" to save

### Managing Existing Deals
- **View Current Deals**: See all products currently on sale in a table format
- **Edit Deals**: Click the edit button to modify discount percentage or original price
- **Remove Deals**: Click the trash button to remove a product from today's deals

### Deal Information Displayed
- Product image and name
- Brand
- Original price
- Discount percentage badge
- Sale price (calculated automatically)
- Total savings amount
- Quick action buttons (edit/delete)

## Backend Integration
- Products are marked with `isOnSale: true` when added to deals
- Original price and discount percentage are stored in the database
- Sale price is calculated dynamically: `originalPrice - (originalPrice * discountPercentage / 100)`
- Removing from deals sets `isOnSale: false` and clears discount data

## Permissions
- Only users with ROLE_ADMIN can access this interface
- Protected route ensures security
- API calls use authenticated endpoints

## API Endpoints Used
- `GET /api/v1/products/all` - Fetch all products for selection
- `GET /api/v1/products/todays-deals` - Fetch current deals
- `PUT /api/v1/products/update/{id}` - Update product deal status

## Tips for Best Results
1. Set realistic discount percentages (typically 10-50%)
2. Ensure original price is accurate for proper savings calculation
3. Regularly review and update deals to keep them fresh
4. Use the search function to quickly find specific products
5. Monitor the deals table to see which products are currently promoted

## Troubleshooting

### Common Issues and Solutions

#### Products not appearing in search
- **Problem**: No products visible when clicking "Add Product to Deals"
- **Solution**: Check backend connection and ensure products exist in database
- **Debug**: Open browser console (F12) and check for API errors

#### Images not loading
- **Problem**: Product images show as broken or placeholder
- **Solution**: Images will automatically fallback to placeholder.png if not found
- **Note**: Make sure placeholder.png exists in public/images/ folder

#### Products not saving to Today's Deals
- **Problem**: After clicking "Add to Deals", product doesn't appear in current deals
- **Causes**:
  1. Authentication issues (ensure you're logged in as admin)
  2. API endpoint mismatch
  3. Data validation errors
- **Debug Steps**:
  1. Open browser console (F12)
  2. Go to Network tab
  3. Try adding a product to deals
  4. Check if PUT request to `/product/{id}/update` returns 200 status
  5. Check response for error messages

#### Deals not visible after adding
- **Problem**: Products added to deals don't show in "Current Deals" table
- **Solution**: 
  1. Refresh the page
  2. Check if `isOnSale` field was properly set to `true`
  3. Verify backend `/todays-deals` endpoint is working

### Debug Mode
To enable debug logging:
1. Open browser console (F12)
2. Look for API request logs starting with 🔵
3. Check response data structure

### Manual Testing Steps
1. **Test API endpoints**:
   ```bash
   # Test all products
   curl http://localhost:9090/api/v1/products/all
   
   # Test today's deals
   curl http://localhost:9090/api/v1/products/todays-deals
   ```

2. **Test admin access**:
   - Login as admin user
   - Navigate to http://localhost:5180/admin/todays-deals
   - Should see admin interface (not 401 unauthorized)

3. **Test product addition**:
   - Click "Add Product to Deals"
   - Search and select a product
   - Set discount percentage (e.g., 20)
   - Click "Add to Deals"
   - Check browser console for errors
   - Refresh page to see if product appears in deals table

- If products don't appear in search: Check backend connection and product data
- If deals don't save: Verify admin authentication and backend API availability
- If images don't load: Ensure product images are properly uploaded and accessible
