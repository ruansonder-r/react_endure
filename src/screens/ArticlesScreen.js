import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../config/firebase';
import BentoBoxLayout from '../components/BentoBoxLayout';
import LoadingSpinner from '../components/LoadingSpinner';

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

  const handleArticlePress = (transformedArticle) => {
    // Find the original article data by ID to ensure we have all fields
    const originalArticle = articles.find(a => a.id === transformedArticle.id);
    navigation.navigate('ArticleDetail', { article: originalArticle || transformedArticle });
  };

  // Transform articles data for BentoBoxLayout
  const transformedArticles = articles.map(article => ({
    id: article.id,
    title: article.title,
    description: article.excerpt || article.content?.substring(0, 150) + '...' || 'No description available',
    fullDescription: article.content || article.excerpt || 'Full article content coming soon...',
    image: article.imageUrl,
    author: article.author || 'Endure Team',
    readTime: article.readTime || '5 min read',
    createdAt: article.createdAt
  }));

  if (loading) {
    return <LoadingSpinner message="Loading articles..." />;
  }

  return (
    <BentoBoxLayout 
      articles={transformedArticles}
      onArticlePress={handleArticlePress}
    />
  );
};

export default ArticlesScreen;
