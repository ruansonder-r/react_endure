import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { TouchableOpacity, Text, ActivityIndicator } from 'react-native';

// Simple Button component without NativeWind for testing
const SimpleButton = ({ 
  title, 
  onPress, 
  variant = 'primary', 
  size = 'medium', 
  disabled = false, 
  loading = false,
  testID = 'button'
}) => {
  return (
    <TouchableOpacity
      testID={testID}
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
    >
      {loading ? (
        <ActivityIndicator testID="activity-indicator" />
      ) : (
        <Text testID="button-text">{title}</Text>
      )}
    </TouchableOpacity>
  );
};

describe('Simple Button Component', () => {
  const mockOnPress = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with default props', () => {
    const { getByTestId, getByText } = render(
      <SimpleButton title="Test Button" onPress={mockOnPress} />
    );

    expect(getByTestId('button')).toBeTruthy();
    expect(getByText('Test Button')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const { getByTestId } = render(
      <SimpleButton title="Test Button" onPress={mockOnPress} />
    );

    fireEvent.press(getByTestId('button'));
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });

  it('shows loading state', () => {
    const { getByTestId } = render(
      <SimpleButton title="Test Button" onPress={mockOnPress} loading={true} />
    );

    expect(getByTestId('activity-indicator')).toBeTruthy();
  });

  it('is disabled when disabled prop is true', () => {
    const { getByTestId } = render(
      <SimpleButton title="Test Button" onPress={mockOnPress} disabled={true} />
    );

    const button = getByTestId('button');
    fireEvent.press(button);
    expect(mockOnPress).not.toHaveBeenCalled();
  });

  it('is disabled when loading prop is true', () => {
    const { getByTestId } = render(
      <SimpleButton title="Test Button" onPress={mockOnPress} loading={true} />
    );

    const button = getByTestId('button');
    fireEvent.press(button);
    expect(mockOnPress).not.toHaveBeenCalled();
  });
});
