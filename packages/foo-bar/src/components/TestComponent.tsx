'use client';
import React from 'react';
const base = 'div';

const TestComponent: React.FC = () => {
	const Comp = base;
  
	return (
		<Comp
		>
		</Comp>
	);
};

TestComponent.displayName = 'TestComponent';

export default TestComponent;