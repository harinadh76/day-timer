package com.harinadh.daycircle.widget

import android.content.Context
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.RectF
import kotlin.math.roundToInt

data class DayProgressSnapshot(
  val completedPercent: Float,
  val minutesRemaining: Int,
  val percentLabel: String,
  val remainingLabel: String
)

object DayCircleWidgetRenderer {
  private const val totalMinutes = 1440f

  fun buildSnapshot(): DayProgressSnapshot {
    val calendar = java.util.Calendar.getInstance()
    val minutesElapsed =
      calendar.get(java.util.Calendar.HOUR_OF_DAY) * 60 + calendar.get(java.util.Calendar.MINUTE)
    val minutesRemaining = (totalMinutes.toInt() - minutesElapsed).coerceAtLeast(0)
    val completedPercent = (minutesElapsed / totalMinutes) * 100f
    val hoursRemaining = minutesRemaining / 60
    val leftoverMinutes = minutesRemaining % 60

    return DayProgressSnapshot(
      completedPercent = completedPercent,
      minutesRemaining = minutesRemaining,
      percentLabel = String.format(java.util.Locale.US, "%.1f%% complete", completedPercent),
      remainingLabel = "${hoursRemaining}h ${leftoverMinutes}m left"
    )
  }

  fun render(context: Context, snapshot: DayProgressSnapshot): Bitmap {
    val density = context.resources.displayMetrics.density
    val sizePx = (160 * density).roundToInt()
    val strokeWidth = 18f * density
    val bitmap = Bitmap.createBitmap(sizePx, sizePx, Bitmap.Config.ARGB_8888)
    val canvas = Canvas(bitmap)
    val center = sizePx / 2f
    val radius = center - strokeWidth

    val trackPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
      color = Color.parseColor("#312B5F")
      style = Paint.Style.STROKE
      strokeCap = Paint.Cap.ROUND
      this.strokeWidth = strokeWidth
    }

    val progressPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
      color = Color.parseColor("#FFC21A")
      style = Paint.Style.STROKE
      strokeCap = Paint.Cap.ROUND
      this.strokeWidth = strokeWidth
    }

    val primaryTextPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
      color = Color.parseColor("#F6F2EA")
      textAlign = Paint.Align.CENTER
      textSize = 22f * density
      typeface = android.graphics.Typeface.create(android.graphics.Typeface.DEFAULT, android.graphics.Typeface.BOLD)
    }

    val secondaryTextPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
      color = Color.parseColor("#9A93B9")
      textAlign = Paint.Align.CENTER
      textSize = 12f * density
      typeface = android.graphics.Typeface.create(android.graphics.Typeface.DEFAULT, android.graphics.Typeface.NORMAL)
    }

    val rect = RectF(
      center - radius,
      center - radius,
      center + radius,
      center + radius
    )

    canvas.drawArc(rect, -90f, 360f, false, trackPaint)
    canvas.drawArc(rect, -90f, (snapshot.completedPercent / 100f) * 360f, false, progressPaint)
    canvas.drawText(
      String.format(java.util.Locale.US, "%.0f%%", snapshot.completedPercent),
      center,
      center + (4f * density),
      primaryTextPaint
    )
    canvas.drawText(
      "day complete",
      center,
      center + (24f * density),
      secondaryTextPaint
    )

    return bitmap
  }
}
