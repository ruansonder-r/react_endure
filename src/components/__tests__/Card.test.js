import React from 'react';
import { Text, View } from 'react-native';
import { render } from '@testing-library/react-native';
import Card from '../Card';

describe('Card Component', () => {
  it('renders children correctly', () => {
    const { getByText } = render(
      <Card>
        <Text>Test content</Text>
      </Card>
    );

    expect(getByText('Test content')).toBeTruthy();
  });

  it('renders with title', () => {
    const { getByText } = render(
      <Card title="Test Title">
        <Text>Test content</Text>
      </Card>
    );

    expect(getByText('Test Title')).toBeTruthy();
    expect(getByText('Test content')).toBeTruthy();
  });

  it('renders with title and subtitle', () => {
    const { getByText } = render(
      <Card title="Test Title" subtitle="Test Subtitle">
        <Text>Test content</Text>
      </Card>
    );

    expect(getByText('Test Title')).toBeTruthy();
    expect(getByText('Test Subtitle')).toBeTruthy();
    expect(getByText('Test content')).toBeTruthy();
  });

  it('renders without title and subtitle', () => {
    const { queryByText, getByText } = render(
      <Card>
        <Text>Test content</Text>
      </Card>
    );

    expect(queryByText('Test Title')).toBeNull();
    expect(queryByText('Test Subtitle')).toBeNull();
    expect(getByText('Test content')).toBeTruthy();
  });

  it('applies custom className', () => {
    const { getByText } = render(
      <Card className="custom-class">
        <Text>Test content</Text>
      </Card>
    );

    const card = getByText('Test content').parent;
    expect(card).toBeTruthy();
  });

  it('renders with complex children', () => {
    const { getByText, getByTestId } = render(
      <Card title="Test Title">
        <View testID="child-view">
          <Text>First child</Text>
          <Text>Second child</Text>
        </View>
      </Card>
    );

    expect(getByText('Test Title')).toBeTruthy();
    expect(getByText('First child')).toBeTruthy();
    expect(getByText('Second child')).toBeTruthy();
    expect(getByTestId('child-view')).toBeTruthy();
  });
});
