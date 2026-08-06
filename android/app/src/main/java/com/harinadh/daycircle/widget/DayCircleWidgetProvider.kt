package com.harinadh.daycircle.widget

import android.app.AlarmManager
import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.widget.RemoteViews
import com.harinadh.daycircle.MainActivity
import com.harinadh.daycircle.R

class DayCircleWidgetProvider : AppWidgetProvider() {
  override fun onEnabled(context: Context) {
    super.onEnabled(context)
    scheduleUpdates(context)
  }

  override fun onDisabled(context: Context) {
    super.onDisabled(context)
    cancelUpdates(context)
  }

  override fun onUpdate(
    context: Context,
    appWidgetManager: AppWidgetManager,
    appWidgetIds: IntArray
  ) {
    super.onUpdate(context, appWidgetManager, appWidgetIds)
    scheduleUpdates(context)
    updateWidgets(context, appWidgetManager, appWidgetIds)
  }

  override fun onReceive(context: Context, intent: Intent) {
    super.onReceive(context, intent)

    if (intent.action == actionRefresh) {
      refreshAllWidgets(context)
    }
  }

  companion object {
    const val actionRefresh = "com.harinadh.daycircle.widget.ACTION_REFRESH"

    fun refreshAllWidgets(context: Context) {
      val manager = AppWidgetManager.getInstance(context)
      val component = ComponentName(context, DayCircleWidgetProvider::class.java)
      val widgetIds = manager.getAppWidgetIds(component)
      if (widgetIds.isNotEmpty()) {
        updateWidgets(context, manager, widgetIds)
      }
    }

    fun scheduleUpdates(context: Context) {
      val alarmManager = context.getSystemService(Context.ALARM_SERVICE) as AlarmManager
      val pendingIntent = refreshPendingIntent(context)

      alarmManager.cancel(pendingIntent)
      alarmManager.setInexactRepeating(
        AlarmManager.RTC_WAKEUP,
        nextQuarterHour(System.currentTimeMillis()),
        AlarmManager.INTERVAL_FIFTEEN_MINUTES,
        pendingIntent
      )
    }

    fun cancelUpdates(context: Context) {
      val alarmManager = context.getSystemService(Context.ALARM_SERVICE) as AlarmManager
      alarmManager.cancel(refreshPendingIntent(context))
    }

    private fun updateWidgets(
      context: Context,
      appWidgetManager: AppWidgetManager,
      appWidgetIds: IntArray
    ) {
      val snapshot = DayCircleWidgetRenderer.buildSnapshot()
      val ringBitmap = DayCircleWidgetRenderer.render(context, snapshot)

      appWidgetIds.forEach { widgetId ->
        val remoteViews = RemoteViews(context.packageName, R.layout.day_circle_widget).apply {
          setImageViewBitmap(R.id.widget_ring, ringBitmap)
          setTextViewText(R.id.widget_remaining, snapshot.remainingLabel)
          setTextViewText(R.id.widget_completed, snapshot.percentLabel)
          setOnClickPendingIntent(R.id.widget_root, launchAppPendingIntent(context))
        }

        appWidgetManager.updateAppWidget(widgetId, remoteViews)
      }
    }

    private fun launchAppPendingIntent(context: Context): PendingIntent {
      val intent = Intent(context, MainActivity::class.java).apply {
        flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
      }

      return PendingIntent.getActivity(
        context,
        1,
        intent,
        PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
      )
    }

    private fun refreshPendingIntent(context: Context): PendingIntent {
      val intent = Intent(context, DayCircleWidgetProvider::class.java).apply {
        action = actionRefresh
      }

      return PendingIntent.getBroadcast(
        context,
        0,
        intent,
        PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
      )
    }

    private fun nextQuarterHour(now: Long): Long {
      val fifteenMinutesMs = AlarmManager.INTERVAL_FIFTEEN_MINUTES
      return ((now / fifteenMinutesMs) + 1) * fifteenMinutesMs
    }
  }
}
