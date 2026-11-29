import {useLayoutEffect, useRef} from 'react';
import './WordChain.css';

function WordChain({words}) {
    const stripRef = useRef(null);
    const newest = words[0];

    useLayoutEffect(() => {
        const strip = stripRef.current;
        const box = strip.firstElementChild;
        if (!box) return;

        const gap = parseFloat(getComputedStyle(strip).columnGap);
        const distance = box.offsetWidth + gap;

        const animation = strip.animate(
            [
                {transform: `translateX(${distance}px)`},
                {transform: 'translateX(0)'},
            ],
            {duration: 300, easing: 'steps(8, end)'}
        );

        return () => animation.cancel();
    }, [newest]);

    return (
        <div className='word-chain' ref={stripRef}>
            {words.map((word) => (
                <div key={word} className='chain-box'>{word}</div>
            ))}
        </div>
    );
}

export default WordChain;