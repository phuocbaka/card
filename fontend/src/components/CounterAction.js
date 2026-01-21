import Types from '../components/Types';

export const increment = () => {
  return {
    type: Types.INCREMENT
  };
};

export const decrement = () => {
  return {
    type: Types.DECREMENT
  };
};
