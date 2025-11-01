# Angular Deferrable Views - Complete Guide

A comprehensive demonstration of Angular's deferrable views feature with practical examples and use cases.

## What are Deferrable Views?

Deferrable views (introduced in Angular 17) allow you to lazy load components and their dependencies directly in templates using the `@defer` block. This powerful feature helps:

- **Reduce initial bundle size**
- **Improve Time to Interactive (TTI)**
- **Optimize performance** by loading code only when needed
- **Simplify code** compared to manual lazy loading

## Project Structure

This project demonstrates 5 key deferrable view patterns:

### 1. Basic Defer (Manual Trigger)
**File:** `defer-basic.component.ts`

Loads component based on a condition:
```typescript
@defer (when showComponent) {
  <app-heavy-component />
} @placeholder {
  <p>Click to load</p>
} @loading {
  <p>Loading...</p>
}
```

**Use cases:**
- User-initiated actions
- Modal dialogs
- Complex forms that aren't immediately needed

### 2. Defer on Viewport
**File:** `defer-viewport.component.ts`

Loads when element enters the viewport:
```typescript
@defer (on viewport) {
  <app-heavy-component />
} @placeholder {
  <p>Scroll to load</p>
}
```

**Use cases:**
- Images and videos below the fold
- Infinite scroll
- Content that appears as user scrolls

### 3. Defer on Idle
**File:** `defer-idle.component.ts`

Loads when browser is idle:
```typescript
@defer (on idle) {
  <app-heavy-component />
} @placeholder {
  <p>Will load when idle</p>
}
```

**Use cases:**
- Analytics scripts
- Chat widgets
- Non-critical features
- Background services

### 4. Defer on Interaction & Hover
**File:** `defer-interaction.component.ts`

Loads on user interaction:
```typescript
@defer (on interaction) {
  <app-heavy-component />
}

@defer (on hover) {
  <app-heavy-component />
}
```

**Use cases:**
- Dropdown menus
- Tooltips
- Expandable sections
- Interactive components

### 5. Advanced: Timer & Prefetch
**File:** `defer-advanced.component.ts`

Timer-based loading:
```typescript
@defer (on timer(3s)) {
  <app-heavy-component />
}
```

Prefetch strategy:
```typescript
@defer (on interaction; prefetch on idle) {
  <app-heavy-component />
}
```

**Use cases:**
- Timed reveals
- Optimistic loading
- Performance optimization with prefetch

## Key Concepts

### @defer Block
The main block that wraps the deferred content:
```typescript
@defer (trigger conditions) {
  // Lazy loaded content
}
```

### @placeholder
What to show before loading:
```typescript
@defer (on viewport) {
  <app-heavy-component />
} @placeholder {
  <div>Loading indicator</div>
}
```

### @loading
Shows during the loading phase:
```typescript
@defer (on viewport) {
  <app-heavy-component />
} @loading (minimum 500ms) {
  <div>Loading...</div>
}
```

The `minimum` parameter prevents loading flicker for fast loads.

### @error
Handle loading errors:
```typescript
@defer (on viewport) {
  <app-heavy-component />
} @error {
  <div>Failed to load</div>
}
```

## Triggers

### Primary Triggers

| Trigger | Description | Example |
|---------|-------------|---------|
| `when` | Custom condition | `@defer (when condition) {}` |
| `on idle` | Browser idle | `@defer (on idle) {}` |
| `on viewport` | Element visible | `@defer (on viewport) {}` |
| `on interaction` | User clicks/touches | `@defer (on interaction) {}` |
| `on hover` | Mouse hover | `@defer (on hover) {}` |
| `on immediate` | Loads immediately | `@defer (on immediate) {}` |
| `on timer` | After delay | `@defer (on timer(2s)) {}` |

### Multiple Triggers

You can combine triggers with semicolons:
```typescript
@defer (on hover; on interaction) {
  <app-heavy-component />
}
```

### Prefetch

Separate loading from rendering:
```typescript
@defer (on interaction; prefetch on idle) {
  <app-heavy-component />
}
```

This downloads the bundle when idle, but only renders on interaction.

**Prefetch options:**
- `prefetch on idle`
- `prefetch on viewport`
- `prefetch on interaction`
- `prefetch on hover`
- `prefetch on timer(2s)`

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start

# Open http://localhost:4200
```

## What to Observe

### 1. Browser Console
- Component lifecycle logs
- Load timing
- When components initialize

### 2. Network Tab
- Separate bundle chunks loading on demand
- Bundle sizes
- Load timing

### 3. Performance
- Smaller initial bundle
- Faster Time to Interactive
- Components loading when needed

## Performance Benefits

### Before Deferrable Views
```
main.js: 500KB (includes everything)
Initial Load: Slow
TTI: High
```

### After Deferrable Views
```
main.js: 200KB (core only)
chunk-heavy.js: 100KB (loaded on demand)
chunk-analytics.js: 50KB (loaded on idle)
Initial Load: Fast
TTI: Low
```

## Best Practices

1. **Defer Heavy Components**
   - Rich text editors
   - Data visualizations
   - Third-party widgets

2. **Use Appropriate Triggers**
   - `on viewport` for below-the-fold content
   - `on idle` for analytics/tracking
   - `on interaction` for user-initiated features
   - `on hover` for tooltips/previews

3. **Provide Good Placeholders**
   - Show skeletons
   - Indicate loading state
   - Match expected size

4. **Combine with Prefetch**
   - Download early, render later
   - Improves perceived performance

5. **Monitor Bundle Sizes**
   - Check Network tab
   - Verify chunks are split properly
   - Ensure deferred content is actually separate

## Common Patterns

### Image Gallery
```typescript
@defer (on viewport) {
  <app-image-gallery />
} @placeholder {
  <div class="skeleton-gallery"></div>
}
```

### Analytics
```typescript
@defer (on idle) {
  <app-analytics-tracker />
}
```

### Modal Dialog
```typescript
@defer (when showModal) {
  <app-modal />
} @loading {
  <div class="modal-loading"></div>
}
```

### Dropdown Menu
```typescript
@defer (on interaction; prefetch on hover) {
  <app-dropdown-menu />
} @placeholder {
  <button>Menu ▾</button>
}
```

## Browser Support

Deferrable views use modern browser APIs:

- **Intersection Observer** (viewport trigger)
- **requestIdleCallback** (idle trigger)

Fallbacks are automatic for unsupported browsers.

## Resources

- [Official Angular Docs](https://angular.dev/guide/defer)
- [Angular Blog - Deferrable Views](https://blog.angular.io/introducing-angular-v17-4d7033312e4b)
- [Performance Guide](https://angular.dev/best-practices/runtime-performance)

## License

Educational project - Free for learning and teaching

---

**Built with Angular 19+**
