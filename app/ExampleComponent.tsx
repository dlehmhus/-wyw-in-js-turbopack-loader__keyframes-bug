import { styled } from "@linaria/react";

export const Box = styled.div`
  background: #000;
  width: 100px;
  height: 100px;
  @keyframes fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
  animation: 100ms ease fade-in;
`;

export const ExampleComponent = () => {
  return <Box />;
};
