import { useEffect, useState } from "react";
import { CATALOG} from "./Catalog";


const CATEGORIES = [...new Set(CATALOG.map((item) => item.category))];
const Sidebar = () => {
  
  const [openCategories, setOpenCategories] = useState<string[]>(CATEGORIES);   // all open at start

  const toggle = (category: string) => {
    setOpenCategories((open) =>
      open.includes(category)
        ? open.filter((c) => c !== category)   // was open → close it
        : [...open, category],                  // was closed → open it
    );
  };

  const onDragStart = (event: React.DragEvent, kind: string, tech : string) => {
    event.dataTransfer.setData('application/archboard', JSON.stringify({kind, tech}));
    event.dataTransfer.effectAllowed = 'move';
  }
  return (
    <aside className="sidebar">
      <h3>Components</h3>
      {CATEGORIES.map((category) => {
       const isOpen = openCategories.includes(category);
       return( 
       <div
          key={category}
           >
            <div className="category-header" onClick={() => toggle(category)}>
              {isOpen ? '▾' : '▸'} {category}
            </div>
            
            {isOpen &&
              CATALOG.filter((c) => c.category === category).map((c) => (
                <div
                  key={c.kind}
                  className="palette-item"
                >
                  <div className="palette-label">{c.label}</div>
                  <div>
                    {c.technologies.map((tech) => (
                        <div
                         key={tech}
                         className="tech-chip"
                         draggable
                         onDragStart={(e) => onDragStart(e, c.kind, tech)}
                         >
                            {tech}
                            </div>
                    ))} 
                  </div>
                </div>
              ))}
        
        </div>
      )} )
        
      }
    </aside>
  )
}

export default Sidebar
