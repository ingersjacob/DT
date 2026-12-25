import type { ReactNode } from 'react';
import { run } from '../core/runtime';
import { InstanceIcon, SubclassIcon } from './icons';

interface ClassTreeProps {
    nodes: any[];
    /** The open nodes. Opening and closing nodes changes this list. */
    expanded: any[];
    isSelected: (node: any) => boolean;
    onSelect: (node: any) => void;
}

/** The class hierarchy: predefined classes, and the entities placed under them. */
export const ClassTree = ({ nodes, expanded, isSelected, onSelect }: ClassTreeProps): ReactNode => (
    <ul className="class-tree">
        {nodes.map((node, index) => {
            const isLeaf = !node.children || node.children.length === 0;
            const position = expanded.indexOf(node);
            const isOpen = position !== -1;
            return (
                <li key={index}>
                    <button
                        type="button"
                        className="tree-toggle"
                        style={{ visibility: isLeaf ? 'hidden' : undefined }}
                        aria-expanded={isOpen}
                        aria-label={isOpen ? 'Close' : 'Open'}
                        onClick={() =>
                            run(() => {
                                if (isOpen) {
                                    expanded.splice(position, 1);
                                } else {
                                    expanded.push(node);
                                }
                            })
                        }
                    >
                        {isOpen ? '▾' : '▸'}
                    </button>
                    <button
                        type="button"
                        className={`tree-label ${isSelected(node) ? 'tree-selected' : ''}`}
                        onClick={() => run(() => onSelect(node))}
                    >
                        {node.isSubclass?.() && <SubclassIcon />}
                        {node.isInstance?.() && <InstanceIcon />}
                        {node.getDisplayName ? node.getDisplayName() : node.displayName}
                    </button>
                    {isOpen && !isLeaf && (
                        <ClassTree nodes={node.children} expanded={expanded} isSelected={isSelected} onSelect={onSelect} />
                    )}
                </li>
            );
        })}
    </ul>
);
