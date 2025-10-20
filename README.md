# Product Printer Mobile App

A React Native mobile application that allows users to add products to an inventory and print product lists to a connected printer.

## Features

- ✅ Add, edit, and delete products
- ✅ Product management with categories, prices, quantities, and barcodes
- ✅ Search and filter products
- ✅ Select multiple products for printing
- ✅ Professional print layouts with product details
- ✅ SQLite database for local storage
- ✅ Modern, intuitive mobile UI

## Screenshots

The app includes three main screens:
1. **Product List** - View all products with search and selection capabilities
2. **Add/Edit Product** - Form to add new products or edit existing ones
3. **Print Screen** - Select products and print them in a formatted layout

## Installation

### Prerequisites

- Node.js (v14 or higher)
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Setup Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **For iOS (macOS only):**
   ```bash
   cd ios && pod install && cd ..
   ```

3. **Run the application:**
   ```bash
   # For Android
   npm run android
   
   # For iOS
   npm run ios
   ```

## Project Structure

```
├── src/
│   ├── screens/
│   │   ├── ProductListScreen.js    # Main product listing screen
│   │   ├── AddProductScreen.js     # Add/edit product form
│   │   └── PrintScreen.js          # Print selection and preview
│   └── services/
│       ├── DatabaseService.js      # SQLite database operations
│       └── PrintService.js         # Printing functionality
├── App.js                          # Main app component with navigation
├── package.json                    # Dependencies and scripts
└── README.md                       # This file
```

## Usage

### Adding Products

1. Tap the "+" button on the main screen
2. Fill in the product details:
   - **Product Name** (required)
   - **Description** (optional)
   - **Price** (optional, numeric)
   - **Category** (optional)
   - **Barcode/SKU** (optional)
   - **Quantity** (optional, numeric)
3. Tap "Add Product" to save

### Managing Products

- **View Products**: All products are displayed on the main screen
- **Search**: Use the search bar to filter products by name, description, or category
- **Edit**: Long press on a product to edit it
- **Delete**: Tap the delete button on a product card
- **Select**: Tap on products to select them for printing

### Printing Products

1. **From Product List**: Select products and tap "Print Selected"
2. **From Print Screen**: Navigate to the Print screen, select products, and tap "Print"
3. The app will generate a professional HTML document with:
   - Product details table
   - Inventory summary
   - Total value calculation
   - Date and time stamp

## Technical Details

### Database
- Uses SQLite for local storage
- Products table with fields: id, name, description, price, category, barcode, quantity, created_at
- CRUD operations for product management

### Printing
- Uses `react-native-print` library
- Generates HTML-based print layouts
- Compatible with any connected printer
- Professional formatting with tables and styling

### UI Framework
- React Native Paper for Material Design components
- Custom styling for modern mobile appearance
- Responsive design for different screen sizes

## Dependencies

### Core Dependencies
- `react-native` - Mobile app framework
- `react-native-paper` - UI component library
- `@react-navigation/native` - Navigation system
- `react-native-print` - Printing functionality
- `react-native-sqlite-storage` - Local database

### Development Dependencies
- TypeScript support
- ESLint for code quality
- Jest for testing

## Troubleshooting

### Common Issues

1. **Metro bundler issues**: Clear cache with `npx react-native start --reset-cache`
2. **Android build issues**: Clean build with `cd android && ./gradlew clean && cd ..`
3. **iOS build issues**: Clean with `cd ios && xcodebuild clean && cd ..`

### Print Issues

- Ensure printer is connected and accessible
- Check printer permissions in device settings
- Verify printer supports HTML/text printing

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.
