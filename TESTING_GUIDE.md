# 🧪 Testing & Troubleshooting Guide

## ✅ How to Test All Features

### **1. Login Page** 🔐
**Test Steps**:
1. Open the app
2. You should see the Login page
3. Try logging in with incorrect credentials → See error message
4. Login with:
   - Username: `user`
   - Password: `1234`
5. You should be redirected to Home page

**Expected Results**:
- ✅ Error message for empty fields
- ✅ Error message for wrong password
- ✅ Successful login redirects to home
- ✅ Username displayed on home page

---

### **2. Home Page** 🏠
**Test Steps**:
1. After login, you're on Home page
2. Check the navbar with:
   - "🏠 Home" 
   - "🏍️ Shop Bikes"
   - "🛒 Cart (0)" with count badge
   - "❤️ Wishlist" with count badge
   - "📦 Orders" 
   - "🚪 Logout"
3. See hero section with bike image
4. See statistics (500+, 10K+, 24/7)
5. See features section
6. See motivational quotes

**Expected Results**:
- ✅ All navigation buttons visible
- ✅ Welcome message with username
- ✅ All sections display correctly
- ✅ Buttons are clickable

---

### **3. Bike Gallery** 🏍️
**Test Steps**:
1. Click "Shop Bikes" or "🏍️ Bikes Available"
2. See grid of bike cards
3. Each card should have:
   - Bike image
   - ♡ Heart icon in top-right
   - Bike name
   - Brand, Engine, Power, Top Speed, Mileage, Fuel
   - Price
   - "🛒 Add to Cart" button
   - "💳 Buy Now" button
4. Test categories:
   - Click different category buttons
   - Bikes filter by category
5. Test search:
   - Type bike name, brand, or category
   - Bikes filter in real-time

**Expected Results**:
- ✅ All bikes display in grid
- ✅ Categories filter correctly
- ✅ Search works for all fields
- ✅ Heart icons visible
- ✅ All buttons functional

---

### **4. Wishlist Heart Icon** ❤️
**Test Steps**:
1. On bike gallery page
2. Click heart icon (♡) on any bike
3. Heart should turn PINK (♥)
4. See notification: "❤️ Added to wishlist!"
5. Click heart again
6. Heart should turn empty (♡)
7. See notification: "💔 Removed from wishlist"
8. Check cart badge - should not increase
9. Check wishlist count in navbar - should increase

**Expected Results**:
- ✅ Heart turns pink when clicked
- ✅ Heart turns empty when clicked again
- ✅ Notification appears
- ✅ Wishlist count updates in navbar
- ✅ Cart count stays the same

---

### **5. Add to Cart** 🛒
**Test Steps**:
1. Click "🛒 Add to Cart" on any bike
2. See notification: "✅ Bike Name added to cart!"
3. Check cart count badge - should increase
4. Add same bike again
5. Check cart - should show quantity as 2
6. Add different bike
7. Check cart count - should be 3 (or 2 items if same bike)

**Expected Results**:
- ✅ Notification appears
- ✅ Cart badge increments
- ✅ Same item increases quantity
- ✅ Different items show separately
- ✅ Cart count updates in navbar

---

### **6. Shopping Cart** 🛒
**Test Steps**:
1. Click cart icon in navbar
2. See all items you added
3. Each item should show:
   - Bike image
   - All details (Brand, Engine, Power, Top Speed, Mileage, Fuel)
   - Quantity with −/+ buttons
   - Individual item total (Price × Qty)
4. Test quantity controls:
   - Click + button → Quantity increases → Price updates
   - Click − button → Quantity decreases → Price updates
   - Click − when qty=1 → Item removes from cart
5. See cart summary on right:
   - Subtotal
   - Shipping (Free)
   - Tax (5%)
   - Grand Total
6. Click "← Continue Shopping" → Go back to bikes
7. Click "Proceed to Payment" → Go to checkout

**Expected Results**:
- ✅ All items display correctly
- ✅ +/− buttons work and update prices
- ✅ Subtotal, tax, total calculate correctly
- ✅ Navigation buttons work
- ✅ Cart summary updates in real-time

---

### **7. Wishlist Page** ❤️
**Test Steps**:
1. Click "❤️ Wishlist" in navbar
2. See all items you favorited
3. Each item should show:
   - Image
   - Details
   - Price
4. Test actions:
   - Click ✕ button → Item removes
   - Click "🛒 Add to Cart" → Item adds and stays in wishlist
   - Click "💳 Buy Now" → Go directly to checkout
5. Remove all items and see empty state

**Expected Results**:
- ✅ All favorited items display
- ✅ Remove button works
- ✅ Add to cart works
- ✅ Buy now works
- ✅ Empty state shows when no items

---

### **8. Checkout & Payment** 💳
**Test Steps**:

#### **Step 1: Delivery Details**
1. Fill delivery address textarea
2. Fill phone number
3. Try submitting empty → See error
4. Fill correctly and continue

#### **Step 2: Select Payment Method**
1. Try proceeding without selecting → See error
2. Select one payment method:
   - 💳 Credit/Debit Card
   - 📱 Phone Pay
   - 🔵 Google Pay
   - 💵 Cash on Delivery

#### **Step 3: Payment Form** (if card selected)
1. Enter card details:
   - Card Number
   - Cardholder Name
   - Expiry Date
   - CVV
2. Try submitting incomplete → See error
3. Fill correctly and submit

#### **Step 4: Payment Success**
1. **Page should be FULL SCREEN** (100% width and height)
2. See:
   - ✓ Checkmark animation
   - "Payment Successful!" message
   - Order summary with items
   - Total price
   - Delivery address and date
   - Payment method confirmation
   - "View My Orders" button
   - "Back to Home" button
3. Page should NOT require scrolling to see everything
4. Click buttons to navigate

**Expected Results**:
- ✅ Form validation works
- ✅ All payment methods selectable
- ✅ Dynamic form fields based on payment method
- ✅ Success page is full-screen
- ✅ All details visible without scrolling
- ✅ Buttons navigate correctly

---

### **9. My Orders** 📦
**Test Steps**:
1. Complete a purchase
2. Click "📦 Orders" in navbar or from success page
3. See order displayed:
   - Order ID
   - Date
   - ✓ Status badge (green)
   - Total price
4. See order details:
   - All ordered bikes with images
   - Bike specifications
   - Delivery address
   - Phone number
   - Payment method
   - Estimated delivery date
5. Test buttons:
   - "🛍️ Reorder" → Go to checkout with same items
   - "📍 Track Order" → Disabled in demo

**Expected Results**:
- ✅ Orders display correctly
- ✅ All details visible
- ✅ Status badges show correctly
- ✅ Navigation buttons work

---

### **10. Logout** 🚪
**Test Steps**:
1. Click "🚪 Logout" button on home page
2. Should redirect to login page
3. Try accessing other pages directly → Redirect to login
4. Data should be cleared:
   - Cart empty
   - Wishlist empty
   - Orders preserved (in new session)

**Expected Results**:
- ✅ Redirects to login page
- ✅ Routes are protected
- ✅ Session data cleared

---

## 🎯 Feature Testing Checklist

- [ ] Login page appears
- [ ] Can login with user/1234
- [ ] Cannot login with wrong credentials
- [ ] Home page displays after login
- [ ] All navbar buttons visible
- [ ] Bike gallery shows all bikes
- [ ] Categories filter bikes
- [ ] Search works for bikes
- [ ] Heart icon works and turns pink
- [ ] Heart toggles on/off
- [ ] Wishlist count updates
- [ ] Add to cart works
- [ ] Cart count badge updates
- [ ] Cart page displays items
- [ ] Quantity +/− buttons work
- [ ] Prices update with quantity
- [ ] Cart summary calculates correctly
- [ ] Continue shopping button works
- [ ] Wishlist page shows items
- [ ] Wishlist remove button works
- [ ] Checkout form validates
- [ ] All payment methods display
- [ ] Payment form fields match method
- [ ] Success page is full-screen
- [ ] Success page visible without scrolling
- [ ] Orders page shows purchases
- [ ] Logout clears session
- [ ] Protected routes redirect to login
- [ ] All CSS looks beautiful
- [ ] All pages responsive on mobile
- [ ] All animations smooth

---

## 🔧 Troubleshooting

### **Issue: Login page not showing**
**Solution**:
1. Clear browser cache (Ctrl+Shift+Delete)
2. Force refresh (Ctrl+F5)
3. Check console for errors (F12)

### **Issue: Cart items not updating**
**Solution**:
1. Ensure you're logged in
2. Try refreshing page
3. Check console for errors
4. Verify items were actually added

### **Issue: Heart icon not turning pink**
**Solution**:
1. Click on the heart icon (♡)
2. Check if notification appears
3. Refresh page and check wishlist
4. Verify CSS is loaded (F12 > Elements)

### **Issue: Payment page not accepting form**
**Solution**:
1. Check all required fields filled
2. Card number should be 16+ digits
3. Expiry format: MM/YY (e.g., 12/25)
4. CVV should be 3 digits
5. Phone number should be numeric

### **Issue: Success page scrolling down**
**Solution**:
1. This should NOT happen - success page is full-screen
2. If scrolling occurs, check CSS class `.payment-success-fullscreen`
3. Verify height: 100vh is applied
4. Verify overflow-y: auto is set
5. Refresh and try again

### **Issue: Responsive design broken on mobile**
**Solution**:
1. Check viewport meta tag in HTML
2. Verify CSS media queries
3. Use browser dev tools (F12)
4. Test at different screen sizes

### **Issue: Buttons not clickable**
**Solution**:
1. Ensure JavaScript is enabled
2. Check console for errors
3. Try zooming to 100% (Ctrl+0)
4. Clear browser cache

### **Issue: Images not loading**
**Solution**:
1. Check public folder has bike images
2. Verify image paths in bikes.js
3. Check browser console for 404 errors
4. Try different browser

---

## 🧪 Test Scenarios

### **Scenario 1: Complete Purchase**
1. Login
2. Browse bikes
3. Add 3 different bikes to cart
4. Go to cart
5. Increase quantity of 1 bike to 3
6. Remove 1 bike
7. Checkout
8. Fill details and pay
9. See success page
10. View orders

**Expected**: Everything works smoothly

### **Scenario 2: Wishlist to Purchase**
1. Login
2. Browse bikes
3. Add 5 bikes to wishlist (hearts)
4. Go to wishlist
5. Remove 2 from wishlist
6. Add 3 to cart
7. Buy now on 1
8. Complete checkout

**Expected**: Wishlist functionality works

### **Scenario 3: Search & Filter**
1. Login
2. Go to bikes
3. Search for "Yamaha" → See Yamaha bikes
4. Click "Sport Bikes" category
5. Search for "price" → No results
6. Search for "GT650" → See bike
7. Try each category

**Expected**: Search and filter work together

### **Scenario 4: Price Calculation**
1. Login
2. Add bike worth ₹5,00,000
3. Add 2 more with different prices
4. Go to cart
5. Verify:
   - Subtotal = sum of all
   - Tax = Subtotal × 5%
   - Total = Subtotal + Tax
6. Increase quantities and verify calculations

**Expected**: All calculations correct

---

## 📊 Expected Test Results

| Feature | Status | Expected |
|---------|--------|----------|
| Login | ✅ | Works with correct credentials |
| Home | ✅ | Displays all sections |
| Gallery | ✅ | Shows all bikes |
| Wishlist | ✅ | Hearts turn pink |
| Cart | ✅ | Items and quantities correct |
| Checkout | ✅ | Form validates |
| Payment | ✅ | Success page full-screen |
| Orders | ✅ | Shows all purchases |
| Logout | ✅ | Clears session |
| CSS | ✅ | Beautiful and responsive |

---

## ✅ After Testing

If all features work:
1. ✅ App is ready to use
2. ✅ Can be deployed
3. ✅ Can be shown to clients
4. ✅ Production quality

If issues found:
1. Check console for errors (F12)
2. Review component code
3. Verify CSS is loaded
4. Check browser compatibility
5. Clear cache and retry

---

## 📱 Browser Testing

Test on:
- ✅ Chrome (Desktop & Mobile)
- ✅ Firefox (Desktop & Mobile)
- ✅ Safari (Desktop & iOS)
- ✅ Edge (Desktop)

---

## 📝 Reporting Issues

If you find issues, check:
1. Console errors (F12 > Console)
2. Component logic
3. CSS classes applied
4. State management
5. Route definitions

**Good luck testing!** 🚀
