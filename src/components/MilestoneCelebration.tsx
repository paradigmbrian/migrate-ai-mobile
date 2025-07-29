import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';
import { Text, Icon, Button } from '@rneui/themed';
import hapticService from '../services/hapticService';

interface MilestoneCelebrationProps {
  visible: boolean;
  title: string;
  message: string;
  type: 'achievement' | 'streak' | 'progress' | 'milestone';
  onClose: () => void;
  onContinue?: () => void;
}

const { width, height } = Dimensions.get('window');

const MilestoneCelebration: React.FC<MilestoneCelebrationProps> = ({
  visible,
  title,
  message,
  type,
  onClose,
  onContinue,
}) => {
  const [animation] = useState(new Animated.Value(0));
  const [scaleAnimation] = useState(new Animated.Value(0));
  const [confettiAnimation] = useState(new Animated.Value(0));

  useEffect(() => {
    if (visible) {
      // Trigger haptic feedback
      hapticService.celebration();

      // Start animations
      Animated.parallel([
        Animated.timing(animation, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnimation, {
          toValue: 1,
          tension: 100,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(confettiAnimation, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // Reset animations
      animation.setValue(0);
      scaleAnimation.setValue(0);
      confettiAnimation.setValue(0);
    }
  }, [visible, animation, scaleAnimation, confettiAnimation]);

  const getTypeIcon = (): string => {
    switch (type) {
      case 'achievement':
        return 'emoji-events';
      case 'streak':
        return 'local-fire-department';
      case 'progress':
        return 'trending-up';
      case 'milestone':
        return 'flag';
      default:
        return 'star';
    }
  };

  const getTypeColor = (): string => {
    switch (type) {
      case 'achievement':
        return '#FFD700';
      case 'streak':
        return '#F59E0B';
      case 'progress':
        return '#10B981';
      case 'milestone':
        return '#8B5CF6';
      default:
        return '#3B82F6';
    }
  };

  const getTypeEmoji = (): string => {
    switch (type) {
      case 'achievement':
        return '🏆';
      case 'streak':
        return '🔥';
      case 'progress':
        return '🎯';
      case 'milestone':
        return '🎉';
      default:
        return '⭐';
    }
  };

  if (!visible) return null;

  return (
    <Animated.View
      style={[
        styles.overlay,
        {
          opacity: animation,
        },
      ]}
    >
      {/* Confetti effect */}
      <Animated.View
        style={[
          styles.confetti,
          {
            transform: [
              {
                translateY: confettiAnimation.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-height, height],
                }),
              },
            ],
          },
        ]}
      >
        {[...Array(20)].map((_, index) => (
          <View
            key={index}
            style={[
              styles.confettiPiece,
              {
                left: Math.random() * width,
                backgroundColor: [
                  '#FFD700',
                  '#FF6B6B',
                  '#4ECDC4',
                  '#45B7D1',
                  '#96CEB4',
                ][Math.floor(Math.random() * 5)],
                // animationDelay: `${Math.random() * 2}s`, // Not supported in React Native
              },
            ]}
          />
        ))}
      </Animated.View>

      {/* Main celebration card */}
      <Animated.View
        style={[
          styles.container,
          {
            transform: [
              {
                scale: scaleAnimation,
              },
            ],
          },
        ]}
      >
        {/* Celebration header */}
        <View style={styles.header}>
          <Text style={styles.emoji}>{getTypeEmoji()}</Text>
          <Text style={styles.celebrationText}>Congratulations!</Text>
        </View>

        {/* Icon and title */}
        <View style={styles.iconContainer}>
          <View
            style={[
              styles.iconBackground,
              {
                backgroundColor: getTypeColor(),
              },
            ]}
          >
            <Icon name={getTypeIcon()} size={48} color="#FFFFFF" />
          </View>
        </View>

        <Text style={styles.title}>{title}</Text>
        <Text style={styles.message}>{message}</Text>

        {/* Action buttons */}
        <View style={styles.buttons}>
          {onContinue && (
            <Button
              title="Continue Journey"
              onPress={() => {
                onContinue();
                onClose();
              }}
              containerStyle={styles.button}
              buttonStyle={[
                styles.primaryButton,
                {
                  backgroundColor: getTypeColor(),
                },
              ]}
            />
          )}

          <Button
            title="Close"
            onPress={onClose}
            type="outline"
            containerStyle={styles.button}
            buttonStyle={styles.secondaryButton}
          />
        </View>

        {/* Decorative elements */}
        <View style={styles.decorations}>
          <View style={[styles.decoration, styles.decoration1]} />
          <View style={[styles.decoration, styles.decoration2]} />
          <View style={[styles.decoration, styles.decoration3]} />
        </View>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  confetti: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  confettiPiece: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    margin: 20,
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    maxWidth: width - 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 16,
  },
  emoji: {
    fontSize: 48,
    marginBottom: 8,
  },
  celebrationText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
  },
  iconContainer: {
    marginBottom: 16,
  },
  iconBackground: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 8,
  },
  message: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 24,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  button: {
    flex: 1,
    marginHorizontal: 8,
  },
  primaryButton: {
    borderRadius: 12,
    paddingVertical: 12,
  },
  secondaryButton: {
    borderRadius: 12,
    paddingVertical: 12,
    borderColor: '#D1D5DB',
  },
  decorations: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
  },
  decoration: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
  },
  decoration1: {
    top: 20,
    right: 20,
  },
  decoration2: {
    bottom: 20,
    left: 20,
  },
  decoration3: {
    top: '50%',
    right: 10,
  },
});

export default MilestoneCelebration;
