import React from 'react';
import { View, Text, ScrollView, Image, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import FlipCard from './FlipCard';
import GlassyButton from './GlassyButton';

const { width } = Dimensions.get('window');

const BentoBoxLayout = ({ 
  articles = [], 
  onArticlePress = () => {},
  numColumns = null // null for auto, 1 for mobile, 2+ for tablets
}) => {
  // Auto-determine columns based on screen width if not specified
  const getNumColumns = () => {
    if (numColumns !== null) return numColumns;
    if (width < 768) return 1; // Mobile
    if (width < 1024) return 2; // Tablet
    return 3; // Large tablet/desktop
  };

  const columns = getNumColumns();
  const cardWidth = columns === 1 ? width - 40 : (width - 40 - (columns - 1) * 20) / columns;

  const renderArticleCard = (article, index) => {
    const cardGradients = [
      ['#ffffff', '#f8fafc'], // Clean white to light gray
      ['#fef7ff', '#faf5ff'], // Soft purple tint
      ['#f0f9ff', '#e0f2fe'], // Light blue gradient
      ['#f7fee7', '#ecfdf5'], // Light green gradient
      ['#fffbeb', '#fef3c7'], // Warm yellow gradient
    ];
    
    const gradientIndex = index % cardGradients.length;
    const selectedGradient = cardGradients[gradientIndex];

    const frontContent = (
      <LinearGradient
        colors={selectedGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ padding: 20, height: 320, position: 'relative' }}
      >
        {article.image && (
          <View style={{
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 5,
          }}>
            <Image 
              source={{ uri: article.image }}
              style={{
                width: '100%',
                height: 160,
                borderRadius: 16,
                marginBottom: 16,
                backgroundColor: '#E0D8C8'
              }}
              resizeMode="cover"
            />
          </View>
        )}
        <Text 
          style={{
            fontSize: 20,
            fontWeight: '700',
            color: '#1f2937',
            marginBottom: 12,
            lineHeight: 28,
            textShadowColor: 'rgba(255, 255, 255, 0.8)',
            textShadowOffset: { width: 0, height: 1 },
            textShadowRadius: 2,
          }}
          numberOfLines={2}
        >
          {article.title}
        </Text>
        <Text 
          style={{
            fontSize: 15,
            color: '#6b7280',
            lineHeight: 22,
            flex: 1,
            textShadowColor: 'rgba(255, 255, 255, 0.5)',
            textShadowOffset: { width: 0, height: 1 },
            textShadowRadius: 1,
          }}
          numberOfLines={3}
        >
          {article.description}
        </Text>
        
        {/* Enhanced floating indicator */}
        <View style={{ 
          position: 'absolute', 
          bottom: 16, 
          right: 16,
          backgroundColor: 'rgba(59, 130, 246, 0.9)',
          paddingHorizontal: 12,
          paddingVertical: 6,
          borderRadius: 20,
          shadowColor: '#3b82f6',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.3,
          shadowRadius: 4,
          elevation: 3,
        }}>
          <Text style={{ 
            fontSize: 12, 
            color: '#ffffff',
            fontWeight: '600'
          }}>
            ✨ Tap to flip
          </Text>
        </View>

        {/* Decorative corner element */}
        <View style={{
          position: 'absolute',
          top: 16,
          right: 16,
          width: 6,
          height: 6,
          borderRadius: 3,
          backgroundColor: 'rgba(59, 130, 246, 0.6)',
        }} />
      </LinearGradient>
    );

    const backContent = (
      <LinearGradient
        colors={['#f9fafb', '#f3f4f6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ padding: 20, minHeight: 320, justifyContent: 'space-between' }}
      >
        <View>
          <Text 
            style={{
              fontSize: 22,
              fontWeight: '700',
              color: '#111827',
              marginBottom: 16,
              textAlign: 'center',
              textShadowColor: 'rgba(255, 255, 255, 0.8)',
              textShadowOffset: { width: 0, height: 1 },
              textShadowRadius: 2,
            }}
          >
            {article.title}
          </Text>
          
          <Text 
            style={{
              fontSize: 15,
              color: '#4b5563',
              lineHeight: 24,
              marginBottom: 20,
              textAlign: 'justify',
              textShadowColor: 'rgba(255, 255, 255, 0.5)',
              textShadowOffset: { width: 0, height: 1 },
              textShadowRadius: 1,
            }}
            numberOfLines={4}
          >
            {article.fullDescription || article.description}
          </Text>
          
          {/* Enhanced metadata section */}
          <View style={{ 
            flexDirection: 'row', 
            justifyContent: 'space-between', 
            marginBottom: 20,
            backgroundColor: 'rgba(255, 255, 255, 0.7)',
            padding: 12,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: 'rgba(209, 213, 219, 0.5)'
          }}>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 11, color: '#9ca3af', fontWeight: '600', marginBottom: 2 }}>
                AUTHOR
              </Text>
              <Text style={{ fontSize: 13, color: '#374151', fontWeight: '600' }}>
                {article.author || 'Endure Team'}
              </Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 11, color: '#9ca3af', fontWeight: '600', marginBottom: 2 }}>
                READ TIME
              </Text>
              <Text style={{ fontSize: 13, color: '#374151', fontWeight: '600' }}>
                {article.readTime || '5 min'}
              </Text>
            </View>
          </View>
        </View>
        
        <View style={{ 
          flexDirection: 'row', 
          gap: 12,
          marginTop: 'auto',
          paddingTop: 8
        }}>
          <GlassyButton
            title="📖 Read More"
            onPress={() => onArticlePress(article)}
            variant="primary"
            size="large"
            style={{ 
              flex: 1,
              shadowColor: '#3b82f6',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 6,
            }}
            textStyle={{
              fontSize: 16,
              fontWeight: '700',
              letterSpacing: 0.5
            }}
          />
        </View>
        
        {/* Decorative elements */}
        <View style={{
          position: 'absolute',
          top: 16,
          left: 16,
          width: 4,
          height: 4,
          borderRadius: 2,
          backgroundColor: 'rgba(59, 130, 246, 0.4)',
        }} />
        <View style={{
          position: 'absolute',
          top: 16,
          right: 16,
          width: 4,
          height: 4,
          borderRadius: 2,
          backgroundColor: 'rgba(59, 130, 246, 0.4)',
        }} />
      </LinearGradient>
    );

    return (
      <FlipCard
        key={article.id || index}
        frontContent={frontContent}
        backContent={backContent}
        style={{
          width: cardWidth,
          marginBottom: 20,
          marginRight: (index + 1) % columns === 0 ? 0 : 20
        }}
        onFlip={(isFlipped) => {
          console.log(`Card ${article.title} flipped: ${isFlipped}`);
        }}
      />
    );
  };

  const renderRow = (articles, rowIndex) => (
    <View 
      key={rowIndex}
      style={{
        flexDirection: 'row',
        justifyContent: 'flex-start',
        marginBottom: 0
      }}
    >
      {articles.map((article, index) => renderArticleCard(article, rowIndex * columns + index))}
    </View>
  );

  // Group articles into rows
  const rows = [];
  for (let i = 0; i < articles.length; i += columns) {
    rows.push(articles.slice(i, i + columns));
  }

  return (
    <ScrollView 
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ padding: 20 }}
      style={{ backgroundColor: '#f8fafc' }}
    >
      <View style={{ marginBottom: 24 }}>
        <Text style={{
          fontSize: 28,
          fontWeight: 'bold',
          color: '#34495E',
          marginBottom: 8,
          textAlign: 'center'
        }}>
          Featured Articles
        </Text>
        <Text style={{
          fontSize: 16,
          color: '#8a7968',
          textAlign: 'center',
          marginBottom: 24
        }}>
          Tap any card to learn more
        </Text>
      </View>
      
      {rows.map((row, index) => renderRow(row, index))}
      
      {articles.length === 0 && (
        <View style={{
          padding: 32,
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 200
        }}>
          <Text style={{
            fontSize: 18,
            color: '#8a7968',
            textAlign: 'center',
            marginBottom: 16
          }}>
            No articles available yet
          </Text>
          <Text style={{
            fontSize: 14,
            color: '#cabfac',
            textAlign: 'center'
          }}>
            Check back soon for fitness tips and guides!
          </Text>
        </View>
      )}
    </ScrollView>
  );
};

export default BentoBoxLayout;
