import React, { useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { AppHeader } from '../../../components';
import { useTheme } from '../../../theme/useTheme';
import { localDateKey } from '../../../utils/healthDates';
import { ProfileScreenNavigation } from '../components/ProfileScreenLayout';
import createStyles from './styles.HealthReport';
import useHealthReports from './useHealthReports';
import {
  ActivityRewardsCard,
  HealthAllTimeSummaryCard,
  HealthReportPreviewModal,
  MetricReportCard,
  ReportDatePickerModal,
  SyncedRecordsCard,
} from './components';

const calendarStringToDate = (value: string) => {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day, 12);
};

const HealthReportsScreen: React.FC<{
  navigation: ProfileScreenNavigation;
}> = ({ navigation }) => {
  const { theme } = useTheme();
  const { colors } = theme;
  const styles = useMemo(() => createStyles(colors), [colors]);
  const {
    activeTab,
    setActiveTab,
    history,
    loading,
    error,
    refresh,
    dailyCoins,
    activityRecords,
    activityRecordsLoading,
    activityRecordsLoadingMore,
    activityRecordsError,
    hasMoreActivityRecords,
    loadMoreActivityRecords,
    healthSummary,
    healthSummaryLoading,
    healthSummaryError,
    from,
    to,
    setFrom,
    setTo,
    shareReport,
    exportPdf,
    totalCoins,
  } = useHealthReports();

  const [datePickerVisible, setDatePickerVisible] = useState(false);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [draftFrom, setDraftFrom] = useState('');
  const [draftTo, setDraftTo] = useState('');
  const [selectingEnd, setSelectingEnd] = useState(false);

  const openDatePicker = () => {
    setDraftFrom(localDateKey(from));
    setDraftTo(localDateKey(to));
    setSelectingEnd(false);
    setDatePickerVisible(true);
  };

  const markedDates: Record<
    string,
    {
      startingDay?: boolean;
      endingDay?: boolean;
      color?: string;
      textColor?: string;
      selected?: boolean;
      selectedColor?: string;
    }
  > = {};

  if (draftFrom && draftTo) {
    const cursor = new Date(`${draftFrom}T00:00:00.000Z`);
    const lastDate = new Date(`${draftTo}T00:00:00.000Z`);
    while (cursor <= lastDate) {
      const dateString = cursor.toISOString().slice(0, 10);
      markedDates[dateString] = {
        startingDay: dateString === draftFrom,
        endingDay: dateString === draftTo,
        color: colors.primaryLight,
        textColor: colors.textPrimary,
      };
      cursor.setUTCDate(cursor.getUTCDate() + 1);
    }
    markedDates[draftFrom] = {
      ...markedDates[draftFrom],
      startingDay: true,
      selected: true,
      selectedColor: colors.primary,
      color: colors.primary,
      textColor: colors.white,
    };
    markedDates[draftTo] = {
      ...markedDates[draftTo],
      endingDay: true,
      selected: true,
      selectedColor: colors.primary,
      color: colors.primary,
      textColor: colors.white,
    };
  } else if (draftFrom) {
    markedDates[draftFrom] = {
      startingDay: true,
      endingDay: true,
      selected: true,
      selectedColor: colors.primary,
      color: colors.primary,
      textColor: colors.white,
    };
  }

  const handleApplyDateRange = () => {
    if (!draftFrom || !draftTo) return;
    setFrom(calendarStringToDate(draftFrom));
    setTo(calendarStringToDate(draftTo));
    setDatePickerVisible(false);
  };

  return (
    <View style={styles.container}>
      <AppHeader
        title="Health Reports"
        subtitle="Your weekly and monthly summaries"
        onBackPress={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <MetricReportCard
          from={from}
          to={to}
          openDatePicker={openDatePicker}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          loading={loading}
          error={error}
          refresh={refresh}
          history={history}
          totalCoins={totalCoins}
          shareReport={shareReport}
          exportPdf={exportPdf}
          onViewPdf={() => setPreviewVisible(true)}
        />

        <HealthAllTimeSummaryCard
          activeTab={activeTab}
          loading={healthSummaryLoading}
          error={healthSummaryError}
          refresh={refresh}
          healthSummary={healthSummary}
        />

        <SyncedRecordsCard
          activeTab={activeTab}
          activityRecords={activityRecords}
          loading={activityRecordsLoading}
          loadingMore={activityRecordsLoadingMore}
          error={activityRecordsError}
          hasMore={hasMoreActivityRecords}
          loadMore={loadMoreActivityRecords}
          refresh={refresh}
        />

        <ActivityRewardsCard
          from={from}
          to={to}
          loading={loading}
          error={error}
          refresh={refresh}
          dailyCoins={dailyCoins}
          totalCoins={totalCoins}
          shareReport={shareReport}
          exportPdf={exportPdf}
          onViewPdf={() => setPreviewVisible(true)}
        />
      </ScrollView>

      <HealthReportPreviewModal
        visible={previewVisible}
        onClose={() => setPreviewVisible(false)}
        from={from}
        to={to}
        activeTab={activeTab}
        history={history}
        totalCoins={totalCoins}
        onDownloadPdf={exportPdf}
        onShare={() => shareReport('Health report')}
      />

      <ReportDatePickerModal
        visible={datePickerVisible}
        onClose={() => setDatePickerVisible(false)}
        draftFrom={draftFrom}
        setDraftFrom={setDraftFrom}
        draftTo={draftTo}
        setDraftTo={setDraftTo}
        selectingEnd={selectingEnd}
        setSelectingEnd={setSelectingEnd}
        markedDates={markedDates}
        onApply={handleApplyDateRange}
        currentDate={draftFrom || localDateKey(to)}
      />
    </View>
  );
};

export default HealthReportsScreen;
