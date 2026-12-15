import {useEffect, useState, useRef} from 'react';
import type { WishItem } from './types/wishes';

const GARLAND_COLORS = ['#e11d48', '#16a34a', '#eab308', '#0284c7' ];

export function App(){
  // СОСТОЯНИЯ
  const [wishes, setWishes] = useState<WishItem[]>([
    {id: 1, text: 'Поспать', tag: 'Путешествия'}
  ]);
  const [draftText, setDraftText] = useState<string>('');
  const [tag, setTag] = useState<WishItem['tag']>('Учеба');

  // РЕФЫ ДЛЯ ДОСТУПА К DOM-ЭЛЕМЕНТАМ
  const wishInput = useRef<HTMLInputElement | null>(null);
  const listEndRef = useRef<HTMLDivElement | null>(null);

  // РЕФ ДЛЯ ХРАНЕНИЯ ID интервала гирлянды без рендеров
  const timerRef = useRef<number | null>(null);
  const [colorIndex, setColorIndex] = useState<number>(0);
  const [intervalMs, setIntervalMs] = useState<number>(800);
  // перевод фокуса в поле ввода по клику
  const handleFocusInput = ():void => {
    wishInput.current?.focus();
  }
  // добавление желания и плавный скролл к концу списка
  const handleAddWish = (e: React.SubmitEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const trimmed = draftText.trim();
    if (!trimmed) {
      wishInput.current?.focus();
      return;
    }
    const newWish: WishItem = {
      id: Date.now(),
      text: trimmed,
      tag
    };
    setWishes((prev)=>[...prev, newWish]);
    setDraftText('');
    listEndRef.current?.scrollIntoView({behavior: 'smooth'});
  };
  // управление интервалом гирлянды через timerRef
  useEffect(()=>{
    if (timerRef.current !== null){
      window.clearInterval(timerRef.current);
      timerRef.current = null
    }
    if (intervalMs === null){
      return;
    }
    timerRef.current = window.setInterval(()=>{
      setColorIndex((prev)=> (prev + 1) % GARLAND_COLORS.length);
    }, intervalMs);
    return () => {
      if (timerRef.current !== null){
        window.clearInterval(timerRef.current);
        timerRef.current = null
      }
    };
  }, [intervalMs]);

    const activeColor = GARLAND_COLORS[colorIndex];


  return (
    <main style={{
      maxWidth: '640px', margin: '40px auto', padding: '0 16px'
    }}>

    </main>
  );
}
export default App;