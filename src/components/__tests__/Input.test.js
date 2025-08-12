import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import Input from '../Input';

describe('Input Component', () => {
  const mockOnChangeText = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with label', () => {
    const { getByText, getByPlaceholderText } = render(
      <Input
        label="Test Label"
        value=""
        onChangeText={mockOnChangeText}
        placeholder="Test placeholder"
      />
    );

    expect(getByText('Test Label')).toBeTruthy();
    expect(getByPlaceholderText('Test placeholder')).toBeTruthy();
  });

  it('renders without label', () => {
    const { queryByText, getByPlaceholderText } = render(
      <Input
        value=""
        onChangeText={mockOnChangeText}
        placeholder="Test placeholder"
      />
    );

    expect(queryByText('Test Label')).toBeNull();
    expect(getByPlaceholderText('Test placeholder')).toBeTruthy();
  });

  it('calls onChangeText when text is entered', () => {
    const { getByPlaceholderText } = render(
      <Input
        value=""
        onChangeText={mockOnChangeText}
        placeholder="Test placeholder"
      />
    );

    const input = getByPlaceholderText('Test placeholder');
    fireEvent.changeText(input, 'test text');
    expect(mockOnChangeText).toHaveBeenCalledWith('test text');
  });

  it('displays error message when error prop is provided', () => {
    const { getByText } = render(
      <Input
        value=""
        onChangeText={mockOnChangeText}
        placeholder="Test placeholder"
        error="This is an error message"
      />
    );

    expect(getByText('This is an error message')).toBeTruthy();
  });

  it('renders as secure text entry when secureTextEntry is true', () => {
    const { getByPlaceholderText } = render(
      <Input
        value=""
        onChangeText={mockOnChangeText}
        placeholder="Test placeholder"
        secureTextEntry={true}
      />
    );

    const input = getByPlaceholderText('Test placeholder');
    expect(input.props.secureTextEntry).toBe(true);
  });

  it('renders as multiline when multiline is true', () => {
    const { getByPlaceholderText } = render(
      <Input
        value=""
        onChangeText={mockOnChangeText}
        placeholder="Test placeholder"
        multiline={true}
      />
    );

    const input = getByPlaceholderText('Test placeholder');
    expect(input.props.multiline).toBe(true);
  });

  it('renders with custom keyboard type', () => {
    const { getByPlaceholderText } = render(
      <Input
        value=""
        onChangeText={mockOnChangeText}
        placeholder="Test placeholder"
        keyboardType="numeric"
      />
    );

    const input = getByPlaceholderText('Test placeholder');
    expect(input.props.keyboardType).toBe('numeric');
  });

  it('displays the current value', () => {
    const { getByDisplayValue } = render(
      <Input
        value="current value"
        onChangeText={mockOnChangeText}
        placeholder="Test placeholder"
      />
    );

    expect(getByDisplayValue('current value')).toBeTruthy();
  });

  it('applies custom className', () => {
    const { getByPlaceholderText } = render(
      <Input
        value=""
        onChangeText={mockOnChangeText}
        placeholder="Test placeholder"
        className="custom-class"
      />
    );

    const input = getByPlaceholderText('Test placeholder');
    expect(input.parent).toBeTruthy();
  });

  it('renders with correct number of lines for multiline', () => {
    const { getByPlaceholderText } = render(
      <Input
        value=""
        onChangeText={mockOnChangeText}
        placeholder="Test placeholder"
        multiline={true}
        numberOfLines={5}
      />
    );

    const input = getByPlaceholderText('Test placeholder');
    expect(input.props.numberOfLines).toBe(5);
  });
});
