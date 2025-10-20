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
import DatabaseService from '../services/DatabaseService';
import PrintService from '../services/PrintService';

const ProductListScreen = ({ navigation }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [printModalVisible, setPrintModalVisible] = useState(false);

  useEffect(() => {
    initializeDatabase();
  }, []);

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [searchQuery, products]);

  const initializeDatabase = async () => {
    try {
      await DatabaseService.init();
    } catch (error) {
      Alert.alert('Error', 'Failed to initialize database');
    }
  };

  const loadProducts = async () => {
    try {
      setLoading(true);
      const productsList = await DatabaseService.getAllProducts();
      setProducts(productsList);
    } catch (error) {
      Alert.alert('Error', 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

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
    await loadProducts();
    setRefreshing(false);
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

    try {
      const productsToPrint = await DatabaseService.getProductsByIds(selectedProducts);
      await PrintService.printProducts(productsToPrint);
      setPrintModalVisible(false);
      clearSelection();
      Alert.alert('Success', 'Print job started successfully');
    } catch (error) {
      Alert.alert('Print Error', error.message || 'Failed to print products');
    }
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
          onPress: async () => {
            try {
              await DatabaseService.deleteProduct(productId);
              await loadProducts();
              Alert.alert('Success', 'Product deleted successfully');
            } catch (error) {
              Alert.alert('Error', 'Failed to delete product');
            }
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

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6366f1" />
        <Text style={styles.loadingText}>Loading products...</Text>
      </View>
    );
  }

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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    color: '#6b7280',
  },
});

export default ProductListScreen;
