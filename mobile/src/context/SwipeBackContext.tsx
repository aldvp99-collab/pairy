import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from 'react';
import { PanResponder, View } from 'react-native';

type RegisterBack = (handler: () => void) => () => void;

const SwipeBackContext = createContext<RegisterBack | null>(null);

export function SwipeBackProvider({ children }: { children: ReactNode }) {
  const backHandlers = useRef<(() => void)[]>([]);

  const registerBack = useMemo<RegisterBack>(
    () => handler => {
      backHandlers.current.push(handler);
      return () => {
        backHandlers.current = backHandlers.current.filter(
          current => current !== handler,
        );
      };
    },
    [],
  );

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => backHandlers.current.length > 0,
        onPanResponderTerminationRequest: () => false,
        onPanResponderRelease: (_, gesture) => {
          if (
            gesture.dx > 60 &&
            gesture.vx > 0 &&
            Math.abs(gesture.dx) > Math.abs(gesture.dy) * 1.2
          ) {
            backHandlers.current.at(-1)?.();
          }
        },
      }),
    [],
  );

  return (
    <SwipeBackContext.Provider value={registerBack}>
      <View style={{ flex: 1 }}>
        {children}
        <View
          style={{
            position: 'absolute',
            top: 70,
            bottom: 0,
            left: 0,
            width: 28,
            zIndex: 999,
          }}
          {...panResponder.panHandlers}
        />
      </View>
    </SwipeBackContext.Provider>
  );
}

export function useSwipeBack(onBack: () => void) {
  const registerBack = useContext(SwipeBackContext);

  useEffect(() => {
    if (!registerBack) return;
    return registerBack(onBack);
  }, [onBack, registerBack]);
}
