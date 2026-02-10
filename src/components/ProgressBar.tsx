import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import * as Progress from 'react-native-progress';
import { colors } from '../utils/colors';

interface Props {
  completed: number;
  total: number;
}

const ProgressBar = memo(({ completed, total }: Props) => {
  const progress = total === 0 ? 0 : completed / total;
  const percentage = Math.round(progress * 100);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>Progress</Text>
        <Text style={styles.percentage}>{percentage}%</Text>
      </View>
      <Progress.Bar
        progress={progress}
        width={null}
        height={12}
        color={colors.primary}
        unfilledColor={colors.progressUnfilled}
        borderWidth={0}
        borderRadius={6}
      />
      <Text style={styles.stats}>
        {completed} of {total} completed
      </Text>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  percentage: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary,
  },
  stats: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },
});

export default ProgressBar;
