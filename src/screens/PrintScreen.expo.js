import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Alert,
  Dimensions,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  List,
  Checkbox,
  Divider,
  ActivityIndicator,
  Text,
  Chip,
} from 'react-native-paper';

const { width } = Dimensions.get('window');

// Mock data for online testing
const mockProducts = [
  {
    id: 1,
    name: 'Laptop Pro 15"',
    description: 'High-performance laptop for professionals',
    price: 1299.99,
    category: 'Electronics',
    barcode: 'LAP001',
    quantity: 5,
    created_at: new Date().toISOString(),
  },
  {
    id: 2,
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with long battery life',
    price: 29.99,
    category: 'Accessories',
    barcode: 'MOU001',
    quantity: 25,
    created_at: new Date().toISOString(),
  },
  {
    id: 3,
    name: 'Mechanical Keyboard',
    description: 'RGB mechanical keyboard with blue switches',
    price: 89.99,
    category: 'Accessories',
    barcode: 'KEY001',
    quantity: 12,
    created_at: new Date().toISOString(),
  },
  {
    id: 4,
    name: 'Monitor 27"',
    description: '4K Ultra HD monitor with HDR support',
    price: 399.99,
    category: 'Electronics',
    barcode: 'MON001',
    quantity: 8,
    created_at: new Date().toISOString(),
  },
  {
    id: 5,
    name: 'USB-C Hub',
    description: 'Multi-port USB-C hub with power delivery',
    price: 49.99,
    category: 'Accessories',
    barcode: 'HUB001',
    quantity: 15,
    created_at: new Date().toISOString(),
  },
];

const PrintScreen = ({ navigation }) => {
  const [products, setProducts] = useState(mockProducts);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [printing, setPrinting] = useState(false);

  const toggleProductSelection = (productId) => {
    setSelectedProducts(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  const selectAll = () => {
    setSelectedProducts(products.map(product => product.id));
  };

  const clearSelection = () => {
    setSelectedProducts([]);
  };

  const handlePrint = async () => {
    if (selectedProducts.length === 0) {
      Alert.alert('No Selection', 'Please select at least one product to print');
      return;
    }

    setPrinting(true);

    // Simulate print process
    setTimeout(() => {
      setPrinting(false);
      const selectedProductNames = products
        .filter(p => selectedProducts.includes(p.id))
        .map(p => p.name)
        .join(', ');
      
      Alert.alert(
        'Print Preview',
        `Would print the following products:\n\n${selectedProductNames}\n\nTotal Value: $${calculateTotalValue().toFixed(2)}\n\nThis is a demo - in the full app, this would generate a professional print document and send it to your printer.`,
        [{ text: 'OK', onPress: () => clearSelection() }]
      );
    }, 1500);
  };

  const calculateTotalValue = () => {
    return selectedProducts.reduce((total, productId) => {
      const product = products.find(p => p.id === productId);
      return total + ((product?.price || 0) * (product?.quantity || 0));
    }, 0);
  };

  const renderProduct = (product) => {
    const isSelected = selectedProducts.includes(product.id);
    const totalValue = (product.price || 0) * (product.quantity || 0);

    return (
      <List.Item
        key={product.id}
        title={product.name}
        description={
          <View style={styles.productDescription}>
            <Text style={styles.descriptionText}>{product.description || 'No description'}</Text>
            <View style={styles.productDetails}>
              {product.category && (
                <Chip style={styles.categoryChip} textStyle={styles.chipText}>
                  {product.category}
                </Chip>
              )}
              <Text style={styles.priceText}>${(product.price || 0).toFixed(2)}</Text>
              <Text style={styles.quantityText}>Qty: {product.quantity || 0}</Text>
              <Text style={styles.totalText}>Total: ${totalValue.toFixed(2)}</Text>
            </View>
          </View>
        }
        left={() => (
          <Checkbox
            status={isSelected ? 'checked' : 'unchecked'}
            onPress={() => toggleProductSelection(product.id)}
          />
        )}
        onPress={() => toggleProductSelection(product.id)}
        style={[
          styles.productItem,
          isSelected && styles.selectedItem
        ]}
      />
    );
  };

  return (
    <View style={styles.container}>
      <Card style={styles.headerCard}>
        <Card.Content>
          <Title style={styles.headerTitle}>Print Products</Title>
          <Paragraph style={styles.headerSubtitle}>
            Select products to include in your print job
          </Paragraph>
          
          <View style={styles.summaryContainer}>
            <Text style={styles.summaryText}>
              {selectedProducts.length} of {products.length} products selected
            </Text>
            {selectedProducts.length > 0 && (
              <Text style={styles.totalValueText}>
                Total Value: ${calculateTotalValue().toFixed(2)}
              </Text>
            )}
          </View>
        </Card.Content>
      </Card>

      <View style={styles.actionButtons}>
        <Button
          mode="outlined"
          onPress={selectAll}
          disabled={products.length === 0}
          style={styles.actionButton}
        >
          Select All
        </Button>
        <Button
          mode="outlined"
          onPress={clearSelection}
          disabled={selectedProducts.length === 0}
          style={styles.actionButton}
        >
          Clear All
        </Button>
      </View>

      <ScrollView style={styles.productsList}>
        {products.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Card.Content style={styles.emptyContent}>
              <Text style={styles.emptyText}>No products available</Text>
              <Text style={styles.emptySubtext}>
                Add some products first to be able to print them
              </Text>
              <Button
                mode="contained"
                onPress={() => navigation.navigate('AddProduct')}
                style={styles.addButton}
              >
                Add Product
              </Button>
            </Card.Content>
          </Card>
        ) : (
          products.map(product => renderProduct(product))
        )}
      </ScrollView>

      {selectedProducts.length > 0 && (
        <View style={styles.printContainer}>
          <Button
            mode="contained"
            onPress={handlePrint}
            disabled={printing}
            style={styles.printButton}
            contentStyle={styles.printButtonContent}
          >
            {printing ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              `Print ${selectedProducts.length} Product${selectedProducts.length > 1 ? 's' : ''}`
            )}
          </Button>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  headerCard: {
    margin: 16,
    elevation: 2,
  },
  headerTitle: {
    color: '#1f2937',
    textAlign: 'center',
  },
  headerSubtitle: {
    textAlign: 'center',
    color: '#6b7280',
    marginTop: 4,
  },
  summaryContainer: {
    marginTop: 16,
    alignItems: 'center',
  },
  summaryText: {
    color: '#6b7280',
    fontSize: 14,
  },
  totalValueText: {
    color: '#059669',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 4,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
    gap: 12,
  },
  actionButton: {
    flex: 1,
  },
  productsList: {
    flex: 1,
    paddingHorizontal: 16,
  },
  productItem: {
    backgroundColor: '#ffffff',
    marginBottom: 8,
    borderRadius: 8,
    elevation: 1,
  },
  selectedItem: {
    borderColor: '#6366f1',
    borderWidth: 2,
  },
  productDescription: {
    flex: 1,
  },
  descriptionText: {
    color: '#6b7280',
    fontSize: 12,
    marginBottom: 4,
  },
  productDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryChip: {
    backgroundColor: '#e0e7ff',
    height: 24,
  },
  chipText: {
    color: '#6366f1',
    fontSize: 10,
  },
  priceText: {
    color: '#059669',
    fontSize: 12,
    fontWeight: 'bold',
  },
  quantityText: {
    color: '#6b7280',
    fontSize: 12,
  },
  totalText: {
    color: '#1f2937',
    fontSize: 12,
    fontWeight: 'bold',
  },
  emptyCard: {
    marginTop: 32,
    elevation: 2,
  },
  emptyContent: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6b7280',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#9ca3af',
    textAlign: 'center',
    marginBottom: 16,
  },
  addButton: {
    backgroundColor: '#6366f1',
  },
  printContainer: {
    padding: 16,
    backgroundColor: '#ffffff',
    elevation: 4,
  },
  printButton: {
    backgroundColor: '#059669',
  },
  printButtonContent: {
    paddingVertical: 8,
  },
});

export default PrintScreen;
