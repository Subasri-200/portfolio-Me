// Reusable animation variants for Framer Motion

// Fade in from bottom with optional delay
export const fadeInUp = (delay = 0) => ({
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            delay,
            ease: "easeOut"
        }
    }
});

// Fade in from left
export const fadeInLeft = (delay = 0) => ({
    hidden: { opacity: 0, x: -50 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.6,
            delay,
            ease: "easeOut"
        }
    }
});

// Fade in from right
export const fadeInRight = (delay = 0) => ({
    hidden: { opacity: 0, x: 50 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.6,
            delay,
            ease: "easeOut"
        }
    }
});

// Scale up animation
export const scaleUp = (delay = 0) => ({
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.5,
            delay,
            ease: "easeOut"
        }
    }
});

// 3D rotation entry
export const rotate3DEntry = (delay = 0) => ({
    hidden: { opacity: 0, rotateY: -30, scale: 0.9 },
    visible: {
        opacity: 1,
        rotateY: 0,
        scale: 1,
        transition: {
            duration: 0.8,
            delay,
            ease: "easeOut"
        }
    }
});

// Stagger children animation
export const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2
        }
    }
};

// Container for staggered items
export const staggerItem = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: "easeOut"
        }
    }
};

// Floating animation (keyframe-based)
export const floatingAnimation = {
    y: [0, -10, 0],
    transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
    }
};

// 3D card hover effect
export const card3DHover = {
    rest: {
        scale: 1,
        rotateX: 0,
        rotateY: 0,
        z: 0
    },
    hover: {
        scale: 1.05,
        z: 50,
        transition: {
            duration: 0.3,
            ease: "easeOut"
        }
    }
};

// Button press animation
export const buttonPress = {
    whileHover: {
        scale: 1.05,
        y: -2,
        boxShadow: "0 10px 30px rgba(255, 20, 147, 0.4)"
    },
    whileTap: {
        scale: 0.95,
        y: 0
    }
};

// Slide in from bottom (for scroll animations)
export const slideInBottom = {
    hidden: { opacity: 0, y: 100 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: "easeOut"
        }
    }
};

// Pulse animation (for attention-grabbing elements)
export const pulseAnimation = {
    scale: [1, 1.05, 1],
    transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
    }
};
