import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../config/firebase';
import Card from '../components/Card';

const ArticlesScreen = ({ navigation }) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = async () => {
    try {
      const q = query(collection(db, 'articles'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const articlesData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setArticles(articlesData);
    } catch (error) {
      console.error('Error loading articles:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderArticle = ({ item }) => (
    <TouchableOpacity onPress={() => navigation.navigate('ArticleDetail', { article: item })}>
      <Card className="mb-4">
        {item.imageUrl && (
          <Image
            source={{ uri: item.imageUrl }}
            className="w-full h-48 rounded-lg mb-3"
            resizeMode="cover"
          />
        )}
        <Text className="text-lg font-semibold text-gray-900 mb-2">
          {item.title}
        </Text>
        <Text className="text-gray-600 mb-2" numberOfLines={2}>
          {item.excerpt}
        </Text>
        <Text className="text-sm text-gray-500">
          {new Date(item.createdAt?.toDate()).toLocaleDateString()}
        </Text>
      </Card>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text className="text-lg">Loading articles...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      <View className="p-6">
        <Text className="text-2xl font-bold text-gray-900 mb-6">
          Fitness Articles
        </Text>
        
        {articles.length === 0 ? (
          <Card>
            <Text className="text-center text-gray-600">
              No articles available yet.
            </Text>
          </Card>
        ) : (
          <FlatList
            data={articles}
            renderItem={renderArticle}
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </View>
  );
};

export default ArticlesScreen;
