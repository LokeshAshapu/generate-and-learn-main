export interface LineExplanation {
  line: number;
  code: string;
  explanation: string;
  concept?: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  keywords: string[];
}

export interface FileExplanation {
  file: string;
  lines: LineExplanation[];
}

interface FileItem {
  name: string;
  content: string;
  language: string;
}

export const generateLineExplanations = (code: string, fileName: string): LineExplanation[] => {
  const lines = code.split('\n');
  const explanations: LineExplanation[] = [];

  lines.forEach((line, index) => {
    const trimmedLine = line.trim();
    const lineNumber = index + 1;

    // Skip empty lines and comments (basic)
    if (!trimmedLine || trimmedLine.startsWith('//') || trimmedLine.startsWith('/*')) {
      return;
    }

    // Generate explanation based on code patterns
    let explanation = '';
    let concept = '';
    let difficulty: 'beginner' | 'intermediate' | 'advanced' = 'beginner';
    let keywords: string[] = [];

    // Import statements
    if (trimmedLine.startsWith('import')) {
      concept = 'Module Import';
      difficulty = 'beginner';
      keywords = ['import', 'module', 'dependency'];
      
      if (trimmedLine.includes('React')) {
        explanation = "Think of this like getting tools from a toolbox. We're bringing in React, which gives us special powers to build interactive websites. It's like borrowing a friend's amazing art supplies!";
      } else if (trimmedLine.includes('useState')) {
        explanation = "We're importing useState, which is like a magic memory box that helps our app remember things and update when they change. It's React's way of keeping track of information!";
      } else {
        explanation = "This line brings in code from another file, like borrowing tools from a friend. It helps us use pre-built features instead of creating everything from scratch!";
      }
    }
    // Function declarations
    else if (trimmedLine.includes('function') || (trimmedLine.includes('=>') && !trimmedLine.includes('onClick'))) {
      concept = 'Function Definition';
      difficulty = 'beginner';
      keywords = ['function', 'component', 'definition'];
      
      if (trimmedLine.includes('App')) {
        explanation = "This creates our main App component - think of it as the blueprint for our entire application. It's like the main recipe that contains all the instructions for what our app should look like and do!";
      } else {
        explanation = "This creates a function, which is like a recipe or set of instructions. When we 'call' this function later, it will follow these instructions and do something useful for us!";
      }
    }
    // State declarations
    else if (trimmedLine.includes('useState')) {
      concept = 'State Management';
      difficulty = 'beginner';
      keywords = ['state', 'useState', 'hook', 'variable'];
      
      if (trimmedLine.includes('count')) {
        explanation = "This creates a special variable called 'count' that can remember and change its value. Think of it like a scoreboard that can be updated - when the number changes, our app automatically shows the new number!";
      } else if (trimmedLine.includes('display')) {
        explanation = "This creates a state variable to store what should be shown on the calculator screen. It's like the display window of a real calculator that shows numbers and results!";
      } else {
        explanation = "This creates a 'state variable' - a special type of memory box that not only stores a value but also tells our app to refresh and show changes when the value updates. It's like a smart sticky note!";
      }
    }
    // Event handlers and arrow functions
    else if (trimmedLine.includes('onClick') || trimmedLine.includes('onChange') || 
             (trimmedLine.includes('=') && trimmedLine.includes('=>'))) {
      concept = 'Event Handling';
      difficulty = 'beginner';
      keywords = ['event', 'click', 'interaction', 'handler'];
      
      if (trimmedLine.includes('onClick')) {
        explanation = "This tells our button what to do when someone clicks it. It's like programming a doorbell - when someone presses it (clicks), it knows exactly what action to perform!";
      } else if (trimmedLine.includes('increment') || trimmedLine.includes('decrement')) {
        explanation = "This creates a function that changes our counter value. Think of it like a remote control button - when pressed, it sends a command to increase or decrease the number!";
      } else {
        explanation = "This creates a function that responds to user actions. It's like teaching our app how to react when users interact with it!";
      }
    }
    // Return statements
    else if (trimmedLine.startsWith('return')) {
      concept = 'Component Return';
      difficulty = 'beginner';
      keywords = ['return', 'JSX', 'render', 'output'];
      explanation = "This is where we describe what our component should look like on the screen. Think of it as giving instructions to a painter about what to draw - we're telling React exactly what to display!";
    }
    // JSX elements
    else if (trimmedLine.includes('<') && trimmedLine.includes('>')) {
      concept = 'JSX Element';
      difficulty = 'beginner';
      keywords = ['JSX', 'element', 'HTML', 'component'];
      
      if (trimmedLine.includes('<div')) {
        explanation = "This creates a container (like an invisible box) that holds other elements together. It's like a folder that organizes papers - it helps group related things on our webpage!";
      } else if (trimmedLine.includes('<button')) {
        explanation = "This creates a clickable button on our webpage. It's like adding a physical button that users can press to make something happen in our app!";
      } else if (trimmedLine.includes('<h1') || trimmedLine.includes('<h2')) {
        explanation = "This creates a heading or title text that's bigger and bolder than regular text. It's like writing a chapter title in a book - it helps organize and highlight important information!";
      } else if (trimmedLine.includes('<span')) {
        explanation = "This creates a small container for text or content. It's like highlighting a specific word in a sentence - it lets us style or manipulate just that part!";
      } else {
        explanation = "This creates an element that will appear on our webpage. JSX lets us write HTML-like code inside our JavaScript, making it easy to describe what we want users to see!";
      }
    }
    // Variable assignments and calculations
    else if (trimmedLine.includes('const ') || trimmedLine.includes('let ') || trimmedLine.includes('var ')) {
      concept = 'Variable Declaration';
      difficulty = 'beginner';
      keywords = ['variable', 'const', 'let', 'assignment'];
      
      if (trimmedLine.includes('parseFloat') || trimmedLine.includes('calculate')) {
        explanation = "This creates a variable to store a calculated value. It's like doing math on paper and writing down the answer so we can use it later!";
      } else {
        explanation = "This creates a labeled box to store information. Think of it like putting a sticker with a name on a jar - now we can easily find and use this information later in our code!";
      }
    }
    // Conditional statements
    else if (trimmedLine.includes('if') || trimmedLine.includes('else')) {
      concept = 'Conditional Logic';
      difficulty = 'intermediate';
      keywords = ['condition', 'if', 'else', 'logic'];
      explanation = "This creates a decision point in our code. It's like a fork in the road - depending on whether something is true or false, our program will go down different paths and do different things!";
    }
    // Switch statements
    else if (trimmedLine.includes('switch') || trimmedLine.includes('case')) {
      concept = 'Switch Logic';
      difficulty = 'intermediate';
      keywords = ['switch', 'case', 'condition', 'logic'];
      explanation = "This is like a multi-way decision maker. Instead of many if-else statements, it's like a vending machine - you press one button (case) and it knows exactly what to give you!";
    }
    // Loops and array methods
    else if (trimmedLine.includes('for') || trimmedLine.includes('while') || trimmedLine.includes('.map(')) {
      concept = 'Iteration';
      difficulty = 'intermediate';
      keywords = ['loop', 'iteration', 'repeat', 'array'];
      
      if (trimmedLine.includes('.map(')) {
        explanation = "This goes through a list of items and creates something new for each one. It's like having a factory assembly line - each item goes in, gets transformed, and comes out as something new!";
      } else {
        explanation = "This repeats an action multiple times, like following the same recipe step for each ingredient. It's a way to avoid writing the same code over and over again!";
      }
    }
    // CSS/Styling
    else if (trimmedLine.includes('className') || trimmedLine.includes('style')) {
      concept = 'Styling';
      difficulty = 'beginner';
      keywords = ['CSS', 'styling', 'appearance', 'design'];
      explanation = "This adds styling to make our element look pretty! It's like choosing the color, size, and decoration for our webpage elements - making them beautiful and user-friendly!";
    }
    // Mathematical operations
    else if (trimmedLine.includes('+') || trimmedLine.includes('-') || trimmedLine.includes('*') || trimmedLine.includes('/')) {
      concept = 'Mathematical Operation';
      difficulty = 'beginner';
      keywords = ['math', 'calculation', 'arithmetic'];
      explanation = "This performs a mathematical calculation, just like using a calculator! The computer does the math for us and gives us the result.";
    }
    // Default explanation for other lines
    else if (trimmedLine.length > 0) {
      concept = 'Code Logic';
      difficulty = 'beginner';
      keywords = ['logic', 'instruction'];
      explanation = "This line contains instructions for our program to follow. Each line of code is like a step in a recipe - it tells the computer exactly what to do!";
    }

    if (explanation) {
      explanations.push({
        line: lineNumber,
        code: line,
        explanation,
        concept,
        difficulty,
        keywords
      });
    }
  });

  return explanations;
};

export const generateProjectExplanations = (files: FileItem[]): FileExplanation[] => {
  return files.map((file) => {
    const lineExplanations = generateLineExplanations(file.content, file.name);
    return {
      file: file.name,
      lines: lineExplanations,
    };
  });
};
