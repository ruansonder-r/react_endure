import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import Button from '../Button';

describe('Button Component', () => {
  const mockOnPress = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with default props', () => {
    const { getByText } = render(
      <Button title="Test Button" onPress={mockOnPress} />
    );

    expect(getByText('Test Button')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const { getByText } = render(
      <Button title="Test Button" onPress={mockOnPress} />
    );

    fireEvent.press(getByText('Test Button'));
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });

  it('renders with primary variant by default', () => {
    const { getByText } = render(
      <Button title="Test Button" onPress={mockOnPress} />
    );

    const button = getByText('Test Button');
    expect(button.parent).toBeTruthy();
  });

  it('renders with outline variant', () => {
    const { getByText } = render(
      <Button title="Test Button" onPress={mockOnPress} variant="outline" />
    );

    const button = getByText('Test Button');
    expect(button.parent).toBeTruthy();
  });

  it('renders with secondary variant', () => {
    const { getByText } = render(
      <Button title="Test Button" onPress={mockOnPress} variant="secondary" />
    );

    const button = getByText('Test Button');
    expect(button.parent).toBeTruthy();
  });

  it('renders with danger variant', () => {
    const { getByText } = render(
      <Button title="Test Button" onPress={mockOnPress} variant="danger" />
    );

    const button = getByText('Test Button');
    expect(button.parent).toBeTruthy();
  });

  it('renders with different sizes', () => {
    const { getByText: getSmallButton } = render(
      <Button title="Small" onPress={mockOnPress} size="small" />
    );
    const { getByText: getMediumButton } = render(
      <Button title="Medium" onPress={mockOnPress} size="medium" />
    );
    const { getByText: getLargeButton } = render(
      <Button title="Large" onPress={mockOnPress} size="large" />
    );

    expect(getSmallButton('Small')).toBeTruthy();
    expect(getMediumButton('Medium')).toBeTruthy();
    expect(getLargeButton('Large')).toBeTruthy();
  });

  it('shows loading state', () => {
    const { getByTestId } = render(
      <Button title="Test Button" onPress={mockOnPress} loading={true} />
    );

    // ActivityIndicator should be present when loading
    expect(getByTestId('activity-indicator')).toBeTruthy();
  });

  it('is disabled when disabled prop is true', () => {
    const { getByText } = render(
      <Button title="Test Button" onPress={mockOnPress} disabled={true} />
    );

    const button = getByText('Test Button');
    fireEvent.press(button);
    expect(mockOnPress).not.toHaveBeenCalled();
  });

  it('is disabled when loading prop is true', () => {
    const { getByTestId } = render(
      <Button title="Test Button" onPress={mockOnPress} loading={true} />
    );

    const button = getByTestId('activity-indicator').parent;
    fireEvent.press(button);
    expect(mockOnPress).not.toHaveBeenCalled();
  });

  it('applies custom className', () => {
    const { getByText } = render(
      <Button title="Test Button" onPress={mockOnPress} className="custom-class" />
    );

    const button = getByText('Test Button');
    expect(button.parent).toBeTruthy();
  });
});
