import { useState, useMemo, useRef, useEffect } from 'react';
import { BaseNode } from './BaseNode';


// logic for  vlidating js variables 

const VARIABLE_REGEX = /{{\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*}}/g;

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);

  //  Extracting  variables used use memo for performance 
  const variables = useMemo(() => {
    const matches = [...text.matchAll(VARIABLE_REGEX)];
    return [...new Set(matches.map(m => m[1]))];
  }, [text]);

  //  Auto resize textarea + node
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [text]);

  const width = Math.min(450, Math.max(200, text.length * 6));
  const height = Math.max(100, textareaRef.current?.scrollHeight + 60 || 100);

  return (
    <BaseNode
      title="Text"
      inputs={variables.map(v => ({ id: `${id}-${v}` }))}   //mapping the vraibles with the actual values  
      outputs={[{ id: `${id}-output` }]}
      style={{ width, minHeight: height }}
    >
      <label style={{ fontSize: '12px', fontWeight: 'bold' }}>
        Text:
      </label>


      <textarea
        ref={textareaRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{
          width: '100%',
          resize: 'none',
          overflow: 'hidden',   //  NO SCROLL
          marginTop: '6px',
          padding: '6px',
          fontSize: '12px',
          boxSizing: 'border-box',
        }}
      />
    </BaseNode>
  );
};
