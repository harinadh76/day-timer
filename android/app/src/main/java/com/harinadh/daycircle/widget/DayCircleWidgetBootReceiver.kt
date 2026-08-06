package com.harinadh.daycircle.widget

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent

class DayCircleWidgetBootReceiver : BroadcastReceiver() {
  override fun onReceive(context: Context, intent: Intent) {
    when (intent.action) {
      // ACTION_BOOT_COMPLETED fires after the user unlocks post-reboot.
      // ACTION_LOCKED_BOOT_COMPLETED fires earlier (direct-boot mode) and is
      // needed on Android 12+ where the standard boot broadcast may be deferred.
      Intent.ACTION_BOOT_COMPLETED,
      "android.intent.action.LOCKED_BOOT_COMPLETED",
      // ACTION_MY_PACKAGE_REPLACED is delivered to non-exported receivers only
      // on Android 15+. The manifest sets exported="false" for this receiver
      // so the intent is still delivered when the app updates itself.
      Intent.ACTION_MY_PACKAGE_REPLACED -> {
        DayCircleWidgetProvider.scheduleUpdates(context)
        DayCircleWidgetProvider.refreshAllWidgets(context)
      }
    }
  }
}
