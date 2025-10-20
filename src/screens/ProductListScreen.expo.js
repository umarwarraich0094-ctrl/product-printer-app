import React, { useState, useEffect } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Alert,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  FAB,
  Searchbar,
  Chip,
  Portal,
  Modal,
  List,
  IconButton,
  Text,
  ActivityIndicator,
} from 'react-native-paper';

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
];

const ProductListScreen = ({ navigation }) => {
  const [products, setProducts] = useState(mockProducts);
  const [filteredProducts, setFilteredProducts] = useState(mockProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [printModalVisible, setPrintModalVisible] = useState(false);

  useEffect(() => {
    filterProducts();
  }, [searchQuery, products]);

  const filterProducts = () => {
    if (searchQuery.trim() === '') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category?.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate refresh
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const toggleProductSelection = (productId) => {
    setSelectedProducts(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  const clearSelection = () => {
    setSelectedProducts([]);
  };

  const handlePrint = async () => {
    if (selectedProducts.length === 0) {
      Alert.alert('No Selection', 'Please select products to print');
      return;
    }

    // For online demo, just show an alert
    Alert.alert(
      'Print Preview', 
      `Would print ${selectedProducts.length} selected products.\n\nThis is a demo - in the full app, this would send to your printer.`,
      [
        { text: 'OK', onPress: () => {
          setPrintModalVisible(false);
          clearSelection();
        }}
      ]
    );
  };

  const handleDeleteProduct = (productId) => {
    Alert.alert(
      'Delete Product',
      'Are you sure you want to delete this product?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setProducts(prev => prev.filter(p => p.id !== productId));
            Alert.alert('Success', 'Product deleted successfully');
          },
        },
      ]
    );
  };

  const renderProduct = ({ item }) => {
    const isSelected = selectedProducts.includes(item.id);
    
    return (
      <Card style={[styles.card, isSelected && styles.selectedCard]}>
        <TouchableOpacity
          onPress={() => toggleProductSelection(item.id)}
          onLongPress={() => navigation.navigate('AddProduct', { product: item })}
        >
          <Card.Content>
            <View style={styles.cardHeader}>
              <Title style={styles.productName}>{item.name}</Title>
              <IconButton
                icon="delete"
                size={20}
                onPress={() => handleDeleteProduct(item.id)}
                style={styles.deleteButton}
              />
            </View>
            
            {item.description && (
              <Paragraph style={styles.description}>{item.description}</Paragraph>
            )}
            
            <View style={styles.productDetails}>
              {item.category && (
                <Chip style={styles.categoryChip} textStyle={styles.chipText}>
                  {item.category}
                </Chip>
              )}
              
              <View style={styles.priceQuantity}>
                <Text style={styles.price}>${(item.price || 0).toFixed(2)}</Text>
                <Text style={styles.quantity}>Qty: {item.quantity || 0}</Text>
              </View>
            </View>
            
            {item.barcode && (
              <Text style={styles.barcode}>Barcode: {item.barcode}</Text>
            )}
          </Card.Content>
        </TouchableOpacity>
      </Card>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyText}>No products found</Text>
      <Text style={styles.emptySubtext}>
        {searchQuery ? 'Try adjusting your search' : 'Add your first product to get started'}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Search products..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchbar}
      />

      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={styles.listContainer}
      />

      {selectedProducts.length > 0 && (
        <View style={styles.selectionBar}>
          <Text style={styles.selectionText}>
            {selectedProducts.length} product{selectedProducts.length > 1 ? 's' : ''} selected
          </Text>
          <Button
            mode="contained"
            onPress={() => setPrintModalVisible(true)}
            style={styles.printButton}
          >
            Print Selected
          </Button>
          <Button
            mode="outlined"
            onPress={clearSelection}
            style={styles.clearButton}
          >
            Clear
          </Button>
        </View>
      )}

      <FAB
        style={styles.fab}
        icon="plus"
        onPress={() => navigation.navigate('AddProduct')}
      />

      <Portal>
        <Modal
          visible={printModalVisible}
          onDismiss={() => setPrintModalVisible(false)}
          contentContainerStyle={styles.modal}
        >
          <Title>Print Products</Title>
          <Paragraph>
            You are about to print {selectedProducts.length} selected product{selectedProducts.length > 1 ? 's' : ''}.
            Make sure your printer is connected and ready.
          </Paragraph>
          <View style={styles.modalButtons}>
            <Button
              mode="outlined"
              onPress={() => setPrintModalVisible(false)}
              style={styles.modalButton}
            >
              Cancel
            </Button>
            <Button
              mode="contained"
              onPress={handlePrint}
              style={styles.modalButton}
            >
              Print
            </Button>
          </View>
        </Modal>
      </Portal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  searchbar: {
    margin: 16,
    elevation: 2,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  card: {
    marginBottom: 12,
    elevation: 2,
  },
  selectedCard: {
    borderColor: '#6366f1',
    borderWidth: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productName: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  deleteButton: {
    margin: 0,
  },
  description: {
    color: '#6b7280',
    marginTop: 4,
  },
  productDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  categoryChip: {
    backgroundColor: '#e0e7ff',
  },
  chipText: {
    color: '#6366f1',
    fontSize: 12,
  },
  priceQuantity: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#059669',
  },
  quantity: {
    fontSize: 12,
    color: '#6b7280',
  },
  barcode: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 4,
    fontFamily: 'monospace',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#6366f1',
  },
  selectionBar: {
    position: 'absolute',
    bottom: 80,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 8,
    elevation: 4,
  },
  selectionText: {
    flex: 1,
    color: '#1f2937',
    fontWeight: '500',
  },
  printButton: {
    marginHorizontal: 4,
  },
  clearButton: {
    marginHorizontal: 4,
  },
  modal: {
    backgroundColor: '#ffffff',
    padding: 20,
    margin: 20,
    borderRadius: 8,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 16,
  },
  modalButton: {
    marginLeft: 8,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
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
  },
});

export default ProductListScreen;
