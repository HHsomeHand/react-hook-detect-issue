import clsx from 'clsx';
import React, {useEffect, useState} from 'react';

export function App(
    props
) {
  const [state, setState] = useState(0);

  return (
      <div className={clsx('', props.className)}>
        <div onClick={() => setState(state + 1)}>App</div>
        <Child state={state} />
      </div>
  );
}

function Child(
    props
) {
  const {
    state: propState
  } = props;

  if (propState % 2 === 0) {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      useEffect(() => {
          console.log('hello wrold')
      }, []);
  }
  return (
      <div className={clsx('', props.className)}>
        Child
      </div>
  );
}

export default App;
