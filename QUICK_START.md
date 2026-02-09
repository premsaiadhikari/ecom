# 🚀 Quick Start Guide - Prem's Bike Store

## Installation & Setup

### 1. **Install Dependencies**
```bash
cd product
npm install
```

### 2. **Start Development Server**
```bash
npm run dev
```

The app will open at `http://localhost:5173`

### 3. **Build for Production**
```bash
npm run build
```

---

## 🔐 Login Credentials

| Field | Value |
|-------|-------|
| Username | `user` |
| Password | `1234` |

> Note: The password must be at least 4 characters

---

## 🎯 Quick Feature Tour

### 1️⃣ **After Login - Home Page**
You'll see:
- Welcome message with your username
- Navigation bar with Shop, Cart, Wishlist, Orders, Logout
- Hero section with bike store image
- Statistics and features
- Motivational quotes

**Actions**:
- Click "Shop Now" to go to bikes page
- Click "Cart" to see your shopping cart
- Click "Wishlist" to view favorites
- Click "My Orders" to see purchases
- Click "Logout" to exit

---

### 2️⃣ **Bike Gallery Page**
Features:
- **Categories**: Filter bikes by type
- **Search Bar**: Find bikes by name, brand, or category
- **Bike Cards**: Each showing image, specs, and price

**On Each Bike Card**:
- ❤️ **Heart Icon** (top-right): Click to add/remove from wishlist
- **Specs**: Brand, Engine, Power, Top Speed, Mileage, Fuel
- **Buttons**:
  - 🛒 **Add to Cart**: Add item to cart (quantity can be adjusted later)
  - 💳 **Buy Now**: Go directly to checkout for this item

**Cart Badge**:
- Shows number of items in cart

---

### 3️⃣ **Shopping Cart**
View your items with:
- **Bike Image** and Details
- **Quantity Controls**:
  - **−** Button: Decrease quantity
  - **+** Button: Increase quantity
- **Individual Item Price**: Based on quantity
- **Remove Button**: 🗑️ to delete item

**Cart Summary** (Right Sidebar):
- Subtotal
- Shipping (Free)
- Tax (5%)
- **Grand Total**

**Actions**:
- Click "Continue Shopping" to go back to bikes
- Click "Proceed to Payment" to checkout

---

### 4️⃣ **Wishlist Page**
- **View All Favorites**: Heart (❤️) items you saved
- **On Each Item**:
  - **Remove Button** (✕): Remove from wishlist
  - **Add to Cart**: Move to shopping cart
  - **Buy Now**: Direct checkout

---

### 5️⃣ **Payment & Checkout**
**Step 1 - Delivery Details**:
- Enter your full address
- Enter your phone number

**Step 2 - Payment Method**:
- Select one:
  - 💳 Credit/Debit Card
  - 📱 Phone Pay
  - 🔵 Google Pay
  - 💵 Cash on Delivery

**Card Payment**:
- Card Number
- Cardholder Name
- Expiry Date (MM/YY)
- CVV

**UPI Payment** (Phone Pay / Google Pay):
- UPI ID (e.g., mobile@upi)

**Order Summary** (Right Sidebar):
- Items with quantities
- Total amount
- "Complete Payment" button

---

### 6️⃣ **Payment Success Page** (Full Screen)
After successful payment, you'll see:
- ✓ Success checkmark animation
- "Payment Successful!" message
- **Order Summary**:
  - Item details
  - Total amount
- **Delivery Details**:
  - Your address
  - Phone number
  - Estimated delivery date (5 business days)
- **Payment Info**:
  - Payment method used
  - ✅ Payment Completed

**Buttons**:
- 📦 "View My Orders": See all your orders
- 🏠 "Back to Home": Return to homepage

---

### 7️⃣ **My Orders Page**
- **View All Orders**: List of all purchases
- **Order Card** shows:
  - Order ID and date
  - ✓ Completion status
  - Total amount
- **Order Details**:
  - All items with images
  - Item specifications
  - Delivery address
  - Payment method
  - Estimated delivery date

**Actions**:
- 🛍️ "Reorder": Buy the same items again
- 📍 "Track Order": (Demo - disabled)

---

## 🎨 Key UI Elements

### **Navigation Buttons**
- 🏠 **Home**: Go to homepage
- 🏍️ **Shop Bikes**: Go to bike gallery
- 🛒 **Cart**: View shopping cart (badge shows count)
- ❤️ **Wishlist**: View favorites
- 📦 **Orders**: View purchases
- 🚪 **Logout**: Exit app

### **Action Buttons**
- **Add to Cart**: Add item (you can increase quantity later)
- **Buy Now**: Quick checkout for single item
- **Continue Shopping**: Return to bikes
- **Proceed to Payment**: Go to checkout
- **Complete Payment**: Submit order
- **Remove**: Delete item (🗑️ for cart, ✕ for wishlist)

### **Interactive Elements**
- **Heart Icon (♡)**: Add/remove from wishlist
  - Empty: Not in wishlist
  - Pink: In wishlist
- **+/− Buttons**: Adjust cart quantities
- **Category Buttons**: Filter bikes

---

## 💡 Tips & Tricks

### 🛒 Shopping Cart
- You can add the same item multiple times - it will increase the quantity
- Adjust quantities with +/− buttons
- See real-time total price updates
- Remove items individually

### ❤️ Wishlist
- Click heart icon to save favorites
- View all favorites on Wishlist page
- Add to cart from wishlist
- Buy directly from wishlist

### 💳 Payment
- Use any card details for demo (no real payment)
- Free shipping on all orders
- Tax is calculated automatically
- Estimated delivery: 5 business days

### 📱 Mobile Experience
- All pages are responsive
- Touch-friendly buttons
- Optimized for small screens
- Easy navigation on mobile

---

## ⚠️ Demo Limitations

- **No real payment**: Demo accepts any card details
- **No persistence**: Data clears on logout
- **No backend**: All data is stored in React state
- **Demo credentials**: Use provided username/password

---

## 🎓 Learning Features

This project demonstrates:
- ✅ React Hooks (useState, useContext)
- ✅ React Router (Protected routes)
- ✅ Context API (Global state)
- ✅ Responsive CSS Grid & Flexbox
- ✅ Form handling
- ✅ Array operations (map, filter)
- ✅ Conditional rendering
- ✅ Event handling
- ✅ Component composition
- ✅ Modern CSS with animations

---

## 🐛 Troubleshooting

### **Page not loading?**
- Clear browser cache (Ctrl+Shift+Delete)
- Refresh page (Ctrl+R or Cmd+R)
- Check console for errors (F12)

### **Cart not updating?**
- Ensure you're logged in
- Try refreshing the page
- Check if items were actually added

### **Payment not submitting?**
- Fill all required fields
- Use valid format (MM/YY for expiry)
- Phone number should be numeric

---

## 📞 Support

For issues or questions:
1. Check the FEATURES.md file for detailed information
2. Review component code in `src/components/`
3. Check browser console for error messages

---

## 🎉 Happy Shopping!

Enjoy exploring **Prem's Bike Store**! 🏍️

"Four wheels move the body, two wheels move the soul."
