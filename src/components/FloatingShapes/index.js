import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const Container = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
  overflow: hidden;
`;

const Shape = styled(motion.div)`
  position: absolute;
  border-radius: ${props => props.borderRadius || '50%'};
  background: ${props => props.background};
  filter: blur(${props => props.blur || '0px'});
  opacity: ${props => props.opacity || 0.1};
`;

const FloatingShapes = () => {
    const shapes = [
        // Circles
        {
            width: 200,
            height: 200,
            top: '10%',
            left: '5%',
            background: 'linear-gradient(135deg, rgba(157, 0, 255, 0.2), rgba(88, 0, 163, 0.2))',
            blur: '40px',
            opacity: 0.15,
            borderRadius: '50%',
            duration: 20
        },
        {
            width: 150,
            height: 150,
            top: '60%',
            right: '10%',
            background: 'linear-gradient(135deg, rgba(147, 51, 234, 0.2), rgba(168, 85, 247, 0.2))',
            blur: '30px',
            opacity: 0.12,
            borderRadius: '50%',
            duration: 25
        },
        // Triangles (using clip-path)
        {
            width: 180,
            height: 180,
            top: '70%',
            left: '15%',
            background: 'linear-gradient(135deg, rgba(192, 132, 252, 0.15), rgba(168, 85, 247, 0.15))',
            blur: '25px',
            opacity: 0.1,
            borderRadius: '30%',
            duration: 30
        },
        // Squares/Rects
        {
            width: 120,
            height: 120,
            top: '30%',
            right: '20%',
            background: 'linear-gradient(135deg, rgba(157, 0, 255, 0.1), rgba(147, 51, 234, 0.1))',
            blur: '20px',
            opacity: 0.08,
            borderRadius: '20px',
            duration: 22
        },
        {
            width: 250,
            height: 250,
            bottom: '10%',
            right: '5%',
            background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.12), rgba(192, 132, 252, 0.12))',
            blur: '50px',
            opacity: 0.1,
            borderRadius: '50%',
            duration: 28
        },
        {
            width: 100,
            height: 100,
            top: '50%',
            left: '40%',
            background: 'linear-gradient(135deg, rgba(230, 230, 250, 0.1), rgba(221, 160, 221, 0.1))',
            blur: '15px',
            opacity: 0.08,
            borderRadius: '40%',
            duration: 18
        }
    ];

    return (
        <Container>
            {shapes.map((shape, index) => (
                <Shape
                    key={index}
                    style={{
                        width: shape.width,
                        height: shape.height,
                        top: shape.top,
                        left: shape.left,
                        right: shape.right,
                        bottom: shape.bottom,
                    }}
                    background={shape.background}
                    blur={shape.blur}
                    opacity={shape.opacity}
                    borderRadius={shape.borderRadius}
                    animate={{
                        y: [0, -30, 0],
                        x: [0, 20, 0],
                        rotate: [0, 5, 0],
                        scale: [1, 1.05, 1],
                    }}
                    transition={{
                        duration: shape.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 2
                    }}
                />
            ))}
        </Container>
    );
};

export default FloatingShapes;
