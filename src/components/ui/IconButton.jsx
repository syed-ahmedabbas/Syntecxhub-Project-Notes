import React from 'react';

const IconButton = ({ children, onClick, className = '', title = '', ...props }) => {
	return (
		<button
			type="button"
			onClick={onClick}
			className={`icon-btn ${className}`}
			title={title}
			aria-label={title}
			{...props}
		>
			{children}
		</button>
	);
};

export default IconButton;
