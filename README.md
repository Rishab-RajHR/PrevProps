prevProps is used inside class component lifecycle methods to access previous prop values.

Commonly used in componentDidUpdate(prevProps, prevState).

Helps compare old and new props to decide when to run side effects.

Prevents unnecessary re-renders or infinite update loops.

Useful for fetching data when a specific prop changes.

Enables conditional logic based on prop updates.

Works only in class components, not in hooks directly.

Improves performance by controlling update behavior.

Often paired with prevState for deeper comparisons.
