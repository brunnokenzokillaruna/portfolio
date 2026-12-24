import React from 'react';
import useRevealOnce from './useRevealOnce';

// Wrapper that adds the "revealed" class once it scrolls into view
function Reveal({ as: Tag = 'div', className = '', ...props }) {
  const { elementRef, isRevealed } = useRevealOnce();

  return (
    <Tag
      ref={elementRef}
      className={`${className} ${isRevealed ? 'revealed' : ''}`}
      {...props}
    />
  );
}

export default Reveal;
