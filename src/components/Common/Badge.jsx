import React from 'react';
import clsx from 'clsx';

const Badge = ({ status }) => {
    const styles = {
        'To Do': 'bg-gray-100 text-gray-700 border-gray-200',
        'In Progress': 'bg-blue-50 text-blue-700 border-blue-200',
        'Done': 'bg-green-50 text-green-700 border-green-200',
    };

    const defaultStyle = 'bg-gray-100 text-gray-700 border-gray-200';

    return (
        <span className={clsx(
            "px-2.5 py-0.5 rounded-full text-xs font-medium border",
            styles[status] || defaultStyle
        )}>
            {status}
        </span>
    );
};

export default Badge;
