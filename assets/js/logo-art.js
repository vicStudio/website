(() => {
  'use strict';

  // logo 图形坐标系（单位：设计像素），由参考稿测量得出
  const ART_BOX = { x: 67.75, y: 66.25, width: 261.75, height: 255 };
  const FIT_RATIO = 0.68;
  const STROKE_WIDTH = 6;

  // S：上下两段空心圆弧，上弧开口朝右、下弧开口朝左，外线在交点处衔接成一条连续外轮廓
  const S_TOP = { cx: 126, cy: 124.5, outerRadius: 55.5, innerRadius: 39.5 };
  const S_BOTTOM = { cx: 120, cy: 247, outerRadius: 71.5, innerRadius: 53.5 };
  const S_SPINE = { x: 139.73, y: 178.28 };

  // 原稿所有圆弧断口均为竖直切口，此处记录各断口所在竖线的 x 坐标
  const S_CUT = {
    topRight: 145.5,
    upperInnerBottom: 131.5,
    lowerInnerTop: 133,
    lowerInnerBottom: 131,
    lowerOuterLeft: 100,
  };

  // J：空心矩形顶杠 + 竖笔在底部向左弯钩
  const J_BAR = { x: 206.5, y: 69.5, width: 120, height: 27 };
  const J_STEM = {
    topY: 117,
    bendX: 228,
    bendY: 252,
    outerRadius: 52,
    innerRadius: 24,
    capX: 233,
  };

  function pointOnCircle(cx, cy, radius, x, isUpper) {
    const dx = x - cx;
    const dy = Math.sqrt(Math.max(0, radius * radius - dx * dx));
    return { x, y: isUpper ? cy - dy : cy + dy };
  }

  function angleTo(cx, cy, point) {
    return Math.atan2(point.y - cy, point.x - cx);
  }

  function strokeArc(context, circle, radius, from, to, anticlockwise) {
    context.beginPath();
    context.arc(
      circle.cx,
      circle.cy,
      radius,
      angleTo(circle.cx, circle.cy, from),
      angleTo(circle.cx, circle.cy, to),
      anticlockwise
    );
    context.stroke();
  }

  function strokeS(context) {
    // 外轮廓：上弧外线 → 下弧外线，放在同一条路径中让衔接处自然平滑
    const outerStart = pointOnCircle(
      S_TOP.cx,
      S_TOP.cy,
      S_TOP.outerRadius,
      S_CUT.topRight,
      true
    );
    const outerEnd = pointOnCircle(
      S_BOTTOM.cx,
      S_BOTTOM.cy,
      S_BOTTOM.outerRadius,
      S_CUT.lowerOuterLeft,
      false
    );
    context.beginPath();
    context.arc(
      S_TOP.cx,
      S_TOP.cy,
      S_TOP.outerRadius,
      angleTo(S_TOP.cx, S_TOP.cy, outerStart),
      angleTo(S_TOP.cx, S_TOP.cy, S_SPINE),
      true
    );
    context.arc(
      S_BOTTOM.cx,
      S_BOTTOM.cy,
      S_BOTTOM.outerRadius,
      angleTo(S_BOTTOM.cx, S_BOTTOM.cy, S_SPINE),
      angleTo(S_BOTTOM.cx, S_BOTTOM.cy, outerEnd),
      false
    );
    context.stroke();

    const upperInnerStart = pointOnCircle(
      S_TOP.cx,
      S_TOP.cy,
      S_TOP.innerRadius,
      S_CUT.topRight,
      true
    );
    const upperInnerEnd = pointOnCircle(
      S_TOP.cx,
      S_TOP.cy,
      S_TOP.innerRadius,
      S_CUT.upperInnerBottom,
      false
    );
    strokeArc(context, S_TOP, S_TOP.innerRadius, upperInnerStart, upperInnerEnd, true);

    const lowerInnerStart = pointOnCircle(
      S_BOTTOM.cx,
      S_BOTTOM.cy,
      S_BOTTOM.innerRadius,
      S_CUT.lowerInnerTop,
      true
    );
    const lowerInnerEnd = pointOnCircle(
      S_BOTTOM.cx,
      S_BOTTOM.cy,
      S_BOTTOM.innerRadius,
      S_CUT.lowerInnerBottom,
      false
    );
    strokeArc(context, S_BOTTOM, S_BOTTOM.innerRadius, lowerInnerStart, lowerInnerEnd, false);
  }

  function strokeJ(context) {
    context.beginPath();
    context.rect(J_BAR.x, J_BAR.y, J_BAR.width, J_BAR.height);
    context.stroke();

    const capOffset = J_STEM.capX - J_STEM.bendX;
    const outerArcHeight = Math.sqrt(J_STEM.outerRadius ** 2 - capOffset ** 2);
    const innerArcHeight = Math.sqrt(J_STEM.innerRadius ** 2 - capOffset ** 2);
    const outerEndAngle = Math.atan2(outerArcHeight, capOffset);
    const innerEndAngle = Math.atan2(innerArcHeight, capOffset);

    // 外轮廓：右侧竖线 → 底部弯钩外弧
    context.beginPath();
    context.moveTo(J_STEM.bendX + J_STEM.outerRadius, J_STEM.topY);
    context.lineTo(J_STEM.bendX + J_STEM.outerRadius, J_STEM.bendY);
    context.arc(J_STEM.bendX, J_STEM.bendY, J_STEM.outerRadius, 0, outerEndAngle, false);
    context.stroke();

    // 内轮廓：左侧竖线 → 底部弯钩内弧
    context.beginPath();
    context.moveTo(J_STEM.bendX + J_STEM.innerRadius, J_STEM.topY);
    context.lineTo(J_STEM.bendX + J_STEM.innerRadius, J_STEM.bendY);
    context.arc(J_STEM.bendX, J_STEM.bendY, J_STEM.innerRadius, 0, innerEndAngle, false);
    context.stroke();

    // 竖笔顶部端帽与弯钩左端端帽
    context.beginPath();
    context.moveTo(J_STEM.bendX + J_STEM.innerRadius, J_STEM.topY);
    context.lineTo(J_STEM.bendX + J_STEM.outerRadius, J_STEM.topY);
    context.moveTo(J_STEM.capX, J_STEM.bendY + innerArcHeight);
    context.lineTo(J_STEM.capX, J_STEM.bendY + outerArcHeight);
    context.stroke();
  }

  /**
   * 将 SJ Bus 图形 logo 绘制到 2D 上下文中，居中并等比缩放到画布内
   * @param {CanvasRenderingContext2D} context 目标上下文（尺寸坐标系与 width/height 一致）
   * @param {number} width 画布逻辑宽度
   * @param {number} height 画布逻辑高度
   * @param {string} color 描边颜色
   */
  function draw(context, width, height, color) {
    if (width <= 0 || height <= 0) {
      return;
    }
    const scale = (Math.min(width, height) * FIT_RATIO) / Math.max(ART_BOX.width, ART_BOX.height);

    context.save();
    context.translate(width / 2, height / 2);
    context.scale(scale, scale);
    context.translate(-(ART_BOX.x + ART_BOX.width / 2), -(ART_BOX.y + ART_BOX.height / 2));
    context.strokeStyle = color;
    context.lineWidth = STROKE_WIDTH;
    context.lineCap = 'butt';
    context.lineJoin = 'round';
    strokeS(context);
    strokeJ(context);
    context.restore();
  }

  window.LogoArt = { draw };
})();
