import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Alert, Switch } from 'react-native';
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import { seedAllData } from '../utils/seedData';

const AdminScreen = () => {
  const [activeTab, setActiveTab] = useState('questions');
  const [questions, setQuestions] = useState([]);
  const [articles, setArticles] = useState([]);
  const [mappings, setMappings] = useState([]);
  
  // Debug logging to help troubleshoot
  useEffect(() => {
    console.log('AdminScreen component mounted');
    console.log('seedAllData function available:', typeof seedAllData);
    console.log('Card component available:', typeof Card);
    console.log('Button component available:', typeof Button);
  }, []);
  
  // Question form state
  const [questionText, setQuestionText] = useState('');
  const [questionOptions, setQuestionOptions] = useState(['', '', '', '']);
  const [questionOrder, setQuestionOrder] = useState('');
  
  // Article form state
  const [articleTitle, setArticleTitle] = useState('');
  const [articleExcerpt, setArticleExcerpt] = useState('');
  const [articleContent, setArticleContent] = useState('');
  const [articleImageUrl, setArticleImageUrl] = useState('');
  const [articleVideoUrl, setArticleVideoUrl] = useState('');
  
  // Mapping form state
  const [mappingMinScore, setMappingMinScore] = useState('');
  const [mappingMaxScore, setMappingMaxScore] = useState('');
  const [mappingRecommendation, setMappingRecommendation] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    await Promise.all([
      loadQuestions(),
      loadArticles(),
      loadMappings()
    ]);
  };

  const [seeding, setSeeding] = useState(false);

  const handleSeedData = async () => {
    console.log('🌱 Seed button clicked!');
    
    if (seeding) {
      console.log('Already seeding, ignoring click');
      return;
    }

    // Skip Alert for now and run directly for debugging
    console.log('🚀 Starting seed process directly...');
    setSeeding(true);
    
    try {
      console.log('Calling seedAllData function...');
      const success = await seedAllData();
      console.log('seedAllData returned:', success);
      
      if (success) {
        console.log('✅ Seeding successful!');
        // Try to show alert, but don't fail if it doesn't work
        try {
          Alert.alert('Success', 'Sample data has been seeded successfully! Check the console for details.');
        } catch (alertError) {
          console.log('Alert not available, showing console message instead');
        }
        loadData(); // Reload the data to show the new items
      } else {
        console.log('❌ Seeding failed');
        try {
          Alert.alert('Error', 'Failed to seed data. Check console for details.');
        } catch (alertError) {
          console.log('Alert not available, check console for error details');
        }
      }
    } catch (error) {
      console.error('❌ Seeding error:', error);
      try {
        Alert.alert('Error', 'Failed to seed data: ' + error.message + '\n\nCheck console for details.');
      } catch (alertError) {
        console.log('Alert not available, error details in console');
      }
    } finally {
      setSeeding(false);
    }
  };

  const loadQuestions = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'quizQuestions'));
      const questionsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setQuestions(questionsData.sort((a, b) => a.order - b.order));
    } catch (error) {
      console.error('Error loading questions:', error);
    }
  };

  const loadArticles = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'articles'));
      const articlesData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setArticles(articlesData);
    } catch (error) {
      console.error('Error loading articles:', error);
    }
  };

  const loadMappings = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'recommendationMappings'));
      const mappingsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setMappings(mappingsData.sort((a, b) => a.minScore - b.minScore));
    } catch (error) {
      console.error('Error loading mappings:', error);
    }
  };

  const handleAddQuestion = async () => {
    if (!questionText.trim() || questionOptions.some(opt => !opt.trim())) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      await addDoc(collection(db, 'quizQuestions'), {
        question: questionText.trim(),
        options: questionOptions.map(opt => opt.trim()),
        order: parseInt(questionOrder) || questions.length + 1,
        createdAt: new Date()
      });
      
      setQuestionText('');
      setQuestionOptions(['', '', '', '']);
      setQuestionOrder('');
      loadQuestions();
      Alert.alert('Success', 'Question added successfully');
    } catch (error) {
      console.error('Error adding question:', error);
      Alert.alert('Error', 'Failed to add question');
    }
  };

  const handleAddArticle = async () => {
    if (!articleTitle.trim() || !articleContent.trim()) {
      Alert.alert('Error', 'Please fill in title and content');
      return;
    }

    try {
      await addDoc(collection(db, 'articles'), {
        title: articleTitle.trim(),
        excerpt: articleExcerpt.trim(),
        content: articleContent.trim(),
        imageUrl: articleImageUrl.trim() || null,
        videoUrl: articleVideoUrl.trim() || null,
        createdAt: new Date()
      });
      
      setArticleTitle('');
      setArticleExcerpt('');
      setArticleContent('');
      setArticleImageUrl('');
      setArticleVideoUrl('');
      loadArticles();
      Alert.alert('Success', 'Article added successfully');
    } catch (error) {
      console.error('Error adding article:', error);
      Alert.alert('Error', 'Failed to add article');
    }
  };

  const handleAddMapping = async () => {
    if (!mappingMinScore || !mappingMaxScore || !mappingRecommendation.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      await addDoc(collection(db, 'recommendationMappings'), {
        minScore: parseInt(mappingMinScore),
        maxScore: parseInt(mappingMaxScore),
        recommendation: mappingRecommendation.trim(),
        createdAt: new Date()
      });
      
      setMappingMinScore('');
      setMappingMaxScore('');
      setMappingRecommendation('');
      loadMappings();
      Alert.alert('Success', 'Mapping added successfully');
    } catch (error) {
      console.error('Error adding mapping:', error);
      Alert.alert('Error', 'Failed to add mapping');
    }
  };

  const handleDeleteQuestion = async (questionId) => {
    Alert.alert(
      'Delete Question',
      'Are you sure you want to delete this question?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteDoc(doc(db, 'quizQuestions', questionId));
              loadQuestions();
            } catch (error) {
              console.error('Error deleting question:', error);
              Alert.alert('Error', 'Failed to delete question');
            }
          }
        }
      ]
    );
  };

  const handleDeleteArticle = async (articleId) => {
    Alert.alert(
      'Delete Article',
      'Are you sure you want to delete this article?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteDoc(doc(db, 'articles', articleId));
              loadArticles();
            } catch (error) {
              console.error('Error deleting article:', error);
              Alert.alert('Error', 'Failed to delete article');
            }
          }
        }
      ]
    );
  };

  const handleDeleteMapping = async (mappingId) => {
    Alert.alert(
      'Delete Mapping',
      'Are you sure you want to delete this mapping?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteDoc(doc(db, 'recommendationMappings', mappingId));
              loadMappings();
            } catch (error) {
              console.error('Error deleting mapping:', error);
              Alert.alert('Error', 'Failed to delete mapping');
            }
          }
        }
      ]
    );
  };

  const renderTabButton = (tab, title) => (
    <Button
      title={title}
      variant={activeTab === tab ? 'primary' : 'outline'}
      onPress={() => setActiveTab(tab)}
      size="small"
      className="mr-2"
    />
  );

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-6">
        <Text className="text-2xl font-bold text-gray-900 mb-6">
          Admin Panel
        </Text>
        
        <Card title="Quick Actions" className="mb-6">
          <Text className="text-gray-600 mb-4">
            Need sample data to get started? Click below to populate your database with quiz questions, exercises, and recommendation mappings.
          </Text>
          <Button
            title={seeding ? "🌱 Seeding..." : "🌱 Seed Sample Data"}
            onPress={handleSeedData}
            variant="secondary"
            size="large"
            loading={seeding}
            disabled={seeding}
          />
        </Card>
        
        <View className="flex-row mb-6">
          {renderTabButton('questions', 'Questions')}
          {renderTabButton('articles', 'Articles')}
          {renderTabButton('mappings', 'Mappings')}
        </View>
        
        {activeTab === 'questions' && (
          <View>
            <Card title="Add New Question" className="mb-6">
              <Input
                label="Question Text"
                value={questionText}
                onChangeText={setQuestionText}
                placeholder="Enter the question"
                multiline
              />
              
              {questionOptions.map((option, index) => (
                <Input
                  key={index}
                  label={`Option ${index + 1}`}
                  value={option}
                  onChangeText={(text) => {
                    const newOptions = [...questionOptions];
                    newOptions[index] = text;
                    setQuestionOptions(newOptions);
                  }}
                  placeholder={`Option ${index + 1}`}
                />
              ))}
              
              <Input
                label="Order"
                value={questionOrder}
                onChangeText={setQuestionOrder}
                placeholder="Question order (optional)"
                keyboardType="numeric"
              />
              
              <Button
                title="Add Question"
                onPress={handleAddQuestion}
              />
            </Card>
            
            <Text className="text-lg font-semibold text-gray-900 mb-3">
              Existing Questions
            </Text>
            
            {questions.map((question, index) => (
              <Card key={question.id} className="mb-3">
                <Text className="font-semibold text-gray-900 mb-2">
                  {index + 1}. {question.question}
                </Text>
                {question.options.map((option, optIndex) => (
                  <Text key={optIndex} className="text-gray-600 ml-4">
                    {String.fromCharCode(65 + optIndex)}. {option}
                  </Text>
                ))}
                <View className="flex-row justify-between items-center mt-3">
                  <Text className="text-sm text-gray-500">
                    Order: {question.order}
                  </Text>
                  <Button
                    title="Delete"
                    onPress={() => handleDeleteQuestion(question.id)}
                    variant="danger"
                    size="small"
                  />
                </View>
              </Card>
            ))}
          </View>
        )}
        
        {activeTab === 'articles' && (
          <View>
            <Card title="Add New Article" className="mb-6">
              <Input
                label="Title"
                value={articleTitle}
                onChangeText={setArticleTitle}
                placeholder="Article title"
              />
              
              <Input
                label="Excerpt"
                value={articleExcerpt}
                onChangeText={setArticleExcerpt}
                placeholder="Brief description"
                multiline
              />
              
              <Input
                label="Content"
                value={articleContent}
                onChangeText={setArticleContent}
                placeholder="Full article content"
                multiline
                numberOfLines={6}
              />
              
              <Input
                label="Image URL (optional)"
                value={articleImageUrl}
                onChangeText={setArticleImageUrl}
                placeholder="https://example.com/image.jpg"
              />
              
              <Input
                label="Video URL (optional)"
                value={articleVideoUrl}
                onChangeText={setArticleVideoUrl}
                placeholder="https://example.com/video.mp4"
              />
              
              <Button
                title="Add Article"
                onPress={handleAddArticle}
              />
            </Card>
            
            <Text className="text-lg font-semibold text-gray-900 mb-3">
              Existing Articles
            </Text>
            
            {articles.map((article) => (
              <Card key={article.id} className="mb-3">
                <Text className="font-semibold text-gray-900 mb-2">
                  {article.title}
                </Text>
                <Text className="text-gray-600 mb-2" numberOfLines={2}>
                  {article.excerpt}
                </Text>
                <View className="flex-row justify-between items-center">
                  <Text className="text-sm text-gray-500">
                    {new Date(article.createdAt?.toDate()).toLocaleDateString()}
                  </Text>
                  <Button
                    title="Delete"
                    onPress={() => handleDeleteArticle(article.id)}
                    variant="danger"
                    size="small"
                  />
                </View>
              </Card>
            ))}
          </View>
        )}
        
        {activeTab === 'mappings' && (
          <View>
            <Card title="Add New Mapping" className="mb-6">
              <Input
                label="Minimum Score"
                value={mappingMinScore}
                onChangeText={setMappingMinScore}
                placeholder="0"
                keyboardType="numeric"
              />
              
              <Input
                label="Maximum Score"
                value={mappingMaxScore}
                onChangeText={setMappingMaxScore}
                placeholder="10"
                keyboardType="numeric"
              />
              
              <Input
                label="Recommendation"
                value={mappingRecommendation}
                onChangeText={setMappingRecommendation}
                placeholder="e.g., Beginner Strength Training"
              />
              
              <Button
                title="Add Mapping"
                onPress={handleAddMapping}
              />
            </Card>
            
            <Text className="text-lg font-semibold text-gray-900 mb-3">
              Existing Mappings
            </Text>
            
            {mappings.map((mapping) => (
              <Card key={mapping.id} className="mb-3">
                <Text className="font-semibold text-gray-900 mb-2">
                  Score {mapping.minScore} - {mapping.maxScore}
                </Text>
                <Text className="text-gray-600 mb-2">
                  {mapping.recommendation}
                </Text>
                <View className="flex-row justify-end">
                  <Button
                    title="Delete"
                    onPress={() => handleDeleteMapping(mapping.id)}
                    variant="danger"
                    size="small"
                  />
                </View>
              </Card>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default AdminScreen;
