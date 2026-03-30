
import React from 'react';
import { Slide, SlideType, AppTheme } from '../types';
import ChartComponent from './ChartComponent';
import { TrendingUp, CheckCircle, ArrowLeft } from 'lucide-react';

interface Props {
  slide: Slide;
  theme: AppTheme;
  logo?: string;
  customCss?: string;
  id?: string;
}

const SlideCanvas: React.FC<Props> = ({ slide, theme, logo, customCss, id }) => {
  return (
    <div
      id={id}
      className="slide-canvas"
      style={{
        background: theme.background,
        color: theme.textColor,
        backgroundImage: slide.image ? `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url(${slide.image})` : theme.background,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="noise-overlay" />
      <style>{customCss}</style>

      {/* Logo Display */}
      {logo && (
        <div className="slide-canvas__logo-container">
          <img src={logo} alt="Logo" className="slide-canvas__logo-img" />
        </div>
      )}

      {/* Background Decor */}
      <div
        className="slide-canvas__bg-decor"
        style={{ backgroundColor: theme.primary }}
      />
      <div className="slide-canvas__bg-icon">
        <TrendingUp size={120} color={theme.primary} />
      </div>



      {/* Slide Content */}
      <div 
        className="slide-canvas__content"
        style={{ textAlign: slide.textAlign || 'center' }}
      >
        <h1
          className="slide-canvas__title"
          style={{ 
            color: theme.textColor,
            fontSize: slide.titleSize ? `${slide.titleSize}px` : '60px'
          }}
        >
          {slide.title}
        </h1>

        <p
          className="slide-canvas__subtitle"
          style={{ 
            color: theme.accent,
            fontSize: slide.subtitleSize ? `${slide.subtitleSize}px` : '24px'
          }}
        >
          {slide.subtitle}
        </p>

        {slide.type === SlideType.INTRO && slide.description && (
          <div className="slide-canvas__description">
            <p 
              className="slide-canvas__description-text"
              style={{ fontSize: slide.descriptionSize ? `${slide.descriptionSize}px` : '20px' }}
            >
              {slide.description}
            </p>
            {slide.buttonText && (
              <div
                className="slide-canvas__button"
                style={{ backgroundColor: theme.primary, color: '#000' }}
              >
                {slide.buttonText}
                <ArrowLeft size={28} />
              </div>
            )}
          </div>
        )}

        {slide.type === SlideType.CHART && slide.chartData && (
          <div className="slide-canvas__chart">
            <ChartComponent data={slide.chartData} color={theme.primary} />
          </div>
        )}

        {slide.type === SlideType.STEPS && slide.points && (
          <div 
            className="slide-canvas__steps"
            style={{ 
              alignItems: slide.textAlign === 'center' ? 'center' : slide.textAlign === 'left' ? 'flex-start' : 'flex-end',
              textAlign: slide.textAlign || 'right'
            }}
          >
            {slide.points.map((point, idx) => (
              <div key={idx} className="slide-canvas__step">
                <span className="slide-canvas__step-text">{point}</span>
                <CheckCircle size={40} color={theme.primary} className="slide-canvas__step-icon" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div 
        className="slide-canvas__footer"
        style={{ 
          backgroundColor: theme.footerBg || 'rgba(0, 0, 0, 0.3)',
          borderColor: `rgba(255, 255, 255, 0.1)`
        }}
      >
        <div 
          className="slide-canvas__footer-right"
          style={{ 
            color: theme.footerTextRight || '#ffffff',
            fontWeight: 800
          }}
        >
          منصة المستثمر الاقتصادية
        </div>
        <div 
          className="slide-canvas__footer-left"
          style={{ color: theme.footerTextLeft || theme.primary }}
        >
          al-investor.com
        </div>
      </div>
    </div>
  );
};

export default SlideCanvas;
