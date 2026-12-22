import { useSite } from '../context/site';

const tags = {
  div: 'div',
  p: 'p',
  span: 'span',
  h2: 'h2',
  h3: 'h3',
  ul: 'ul',
  li: 'li',
};

export default function LangSwap({ as = 'div', className = '', delay = 0, children, ...rest }) {
  const { lang } = useSite();
  const Comp = tags[as] ?? 'div';

  return (
    <Comp
      {...rest}
      data-lang={lang}
      className={`lang-swap ${className}`}
      style={delay ? { animationDelay: `${delay}s` } : undefined}
    >
      {children}
    </Comp>
  );
}
