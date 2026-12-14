import React, { useEffect } from 'react';
import { TeacherExpression } from '../data/quizData';
import teacherIdleImg from '../assets/images/teacher-idle.png';
import teacherThinkingImg from '../assets/images/teacher-thinking.png';
import teacherHappyImg from '../assets/images/teacher-happy.png';
import teacherEncourageImg from '../assets/images/teacher-encourage.png';

interface TeacherCharacterProps {
  expression: TeacherExpression;
  className?: string;
}

const TEACHER_IMAGES = {
  idle: teacherIdleImg,
  thinking: teacherThinkingImg,
  happy: teacherHappyImg,
  encourage: teacherEncourageImg,
} as const;

function resolveTeacherImage(expression: TeacherExpression): string {
  switch (expression) {
    case 'happy':
      return TEACHER_IMAGES.happy;
    case 'thinking':
    case 'explaining':
    case 'surprised':
      return TEACHER_IMAGES.thinking;
    case 'encouraging':
      return TEACHER_IMAGES.encourage;
    case 'greeting':
    case 'smiling':
    case 'pointing':
    default:
      return TEACHER_IMAGES.idle;
  }
}

export const TeacherCharacter: React.FC<TeacherCharacterProps> = ({
  expression,
  className = '',
}) => {
  // Preload all 4 transparent full-body PNG states so transitions are instantaneous
  useEffect(() => {
    Object.values(TEACHER_IMAGES).forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const activeSrc = resolveTeacherImage(expression);

  return (
    <div className={`relative flex h-full w-full items-end justify-center select-none ${className}`}>
      <img
        src={activeSrc}
        alt="Cô giáo 3D hướng dẫn bài học Vòng tuần hoàn nước"
        referrerPolicy="no-referrer"
        draggable={false}
        className="block h-full w-full max-h-full max-w-full object-contain object-bottom animate-float-gentle drop-shadow-[0_14px_22px_rgba(15,41,74,0.24)]"
      />
    </div>
  );
};
