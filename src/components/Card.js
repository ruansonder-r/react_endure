import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Card = ({ children, style = {}, title, subtitle, variant = 'default' }) => {
  const getCardStyle = () => {
    const baseStyle = [styles.base];
    
    switch (variant) {
      case 'primary':
        baseStyle.push(styles.primary);
        break;
      case 'secondary':
        baseStyle.push(styles.secondary);
        break;
      case 'elevated':
        baseStyle.push(styles.elevated);
        break;
      default:
        baseStyle.push(styles.default);
    }
    
    return baseStyle;
  };

  return (
    <View style={[...getCardStyle(), style]}>
      {title && (
        <View style={styles.header}>
          <Text style={styles.title}>{title}</Text>
          {subtitle && (
            <Text style={styles.subtitle}>{subtitle}</Text>
          )}
        </View>
      )}
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 24,
    marginBottom: 16,
  },
  default: {
    backgroundColor: '#ffffff',
    borderColor: '#e5e7eb',
  },
  primary: {
    backgroundColor: '#eff6ff',
    borderColor: '#bfdbfe',
  },
  secondary: {
    backgroundColor: '#f0fdf4',
    borderColor: '#bbf7d0',
  },
  elevated: {
    backgroundColor: '#ffffff',
    borderColor: '#f3f4f6',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
});

export default Card;
