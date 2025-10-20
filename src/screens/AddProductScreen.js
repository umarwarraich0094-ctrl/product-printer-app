import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  TextInput,
  Button,
  Card,
  Title,
  HelperText,
  ActivityIndicator,
} from 'react-native-paper';
import DatabaseService from '../services/DatabaseService';

const AddProductScreen = ({ navigation, route }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    barcode: '',
    quantity: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (route.params?.product) {
      const product = route.params.product;
      setFormData({
        name: product.name || '',
        description: product.description || '',
        price: product.price?.toString() || '',
        category: product.category || '',
        barcode: product.barcode || '',
        quantity: product.quantity?.toString() || '',
      });
      setIsEditing(true);
    }
  }, [route.params]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
    }

    if (formData.price && isNaN(parseFloat(formData.price))) {
      newErrors.price = 'Price must be a valid number';
    }

    if (formData.quantity && (isNaN(parseInt(formData.quantity)) || parseInt(formData.quantity) < 0)) {
      newErrors.quantity = 'Quantity must be a valid non-negative number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const productData = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        price: parseFloat(formData.price) || 0,
        category: formData.category.trim(),
        barcode: formData.barcode.trim(),
        quantity: parseInt(formData.quantity) || 0,
      };

      if (isEditing) {
        await DatabaseService.updateProduct(route.params.product.id, productData);
        Alert.alert('Success', 'Product updated successfully');
      } else {
        await DatabaseService.addProduct(productData);
        Alert.alert('Success', 'Product added successfully');
      }

      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to save product');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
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
              await DatabaseService.deleteProduct(route.params.product.id);
              Alert.alert('Success', 'Product deleted successfully');
              navigation.goBack();
            } catch (error) {
              Alert.alert('Error', 'Failed to delete product');
            }
          },
        },
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.title}>
              {isEditing ? 'Edit Product' : 'Add New Product'}
            </Title>

            <View style={styles.inputContainer}>
              <TextInput
                label="Product Name *"
                value={formData.name}
                onChangeText={(value) => handleInputChange('name', value)}
                error={!!errors.name}
                style={styles.input}
                mode="outlined"
              />
              <HelperText type="error" visible={!!errors.name}>
                {errors.name}
              </HelperText>
            </View>

            <View style={styles.inputContainer}>
              <TextInput
                label="Description"
                value={formData.description}
                onChangeText={(value) => handleInputChange('description', value)}
                multiline
                numberOfLines={3}
                style={styles.input}
                mode="outlined"
              />
            </View>

            <View style={styles.row}>
              <View style={[styles.inputContainer, styles.halfWidth]}>
                <TextInput
                  label="Price ($)"
                  value={formData.price}
                  onChangeText={(value) => handleInputChange('price', value)}
                  error={!!errors.price}
                  keyboardType="decimal-pad"
                  style={styles.input}
                  mode="outlined"
                />
                <HelperText type="error" visible={!!errors.price}>
                  {errors.price}
                </HelperText>
              </View>

              <View style={[styles.inputContainer, styles.halfWidth]}>
                <TextInput
                  label="Quantity"
                  value={formData.quantity}
                  onChangeText={(value) => handleInputChange('quantity', value)}
                  error={!!errors.quantity}
                  keyboardType="numeric"
                  style={styles.input}
                  mode="outlined"
                />
                <HelperText type="error" visible={!!errors.quantity}>
                  {errors.quantity}
                </HelperText>
              </View>
            </View>

            <View style={styles.inputContainer}>
              <TextInput
                label="Category"
                value={formData.category}
                onChangeText={(value) => handleInputChange('category', value)}
                style={styles.input}
                mode="outlined"
              />
            </View>

            <View style={styles.inputContainer}>
              <TextInput
                label="Barcode/SKU"
                value={formData.barcode}
                onChangeText={(value) => handleInputChange('barcode', value)}
                style={styles.input}
                mode="outlined"
              />
            </View>

            <View style={styles.buttonContainer}>
              <Button
                mode="contained"
                onPress={handleSubmit}
                disabled={loading}
                style={styles.saveButton}
                contentStyle={styles.buttonContent}
              >
                {loading ? (
                  <ActivityIndicator color="#ffffff" />
                ) : (
                  isEditing ? 'Update Product' : 'Add Product'
                )}
              </Button>

              {isEditing && (
                <Button
                  mode="outlined"
                  onPress={handleDelete}
                  disabled={loading}
                  style={styles.deleteButton}
                  contentStyle={styles.buttonContent}
                  buttonColor="#fee2e2"
                  textColor="#dc2626"
                >
                  Delete Product
                </Button>
              )}

              <Button
                mode="outlined"
                onPress={() => navigation.goBack()}
                disabled={loading}
                style={styles.cancelButton}
                contentStyle={styles.buttonContent}
              >
                Cancel
              </Button>
            </View>
          </Card.Content>
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollView: {
    flex: 1,
  },
  card: {
    margin: 16,
    elevation: 2,
  },
  title: {
    textAlign: 'center',
    marginBottom: 24,
    color: '#1f2937',
  },
  inputContainer: {
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#ffffff',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfWidth: {
    width: '48%',
  },
  buttonContainer: {
    marginTop: 24,
    gap: 12,
  },
  saveButton: {
    backgroundColor: '#6366f1',
  },
  deleteButton: {
    borderColor: '#dc2626',
  },
  cancelButton: {
    borderColor: '#6b7280',
  },
  buttonContent: {
    paddingVertical: 8,
  },
});

export default AddProductScreen;
