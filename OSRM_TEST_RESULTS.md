# OSRM Alternatives Test Results

## ✅ TEST RESULTS: OSRM DOES RETURN MULTIPLE ROUTES!

### Key Finding

The public OSRM server at `router.project-osrm.org` **DOES support alternatives**, but with important limitations.

## Working Parameter Combinations

✅ **These work and return 2 routes:**

1. `alternatives=true` with `overview=full`
   ```
   ?overview=full&alternatives=true
   Returns: 2 routes
   ```

2. With geometries:
   ```
   ?overview=full&alternatives=true&geometries=geojson
   Returns: 2 routes
   ```

3. With steps:
   ```
   ?overview=full&alternatives=true&steps=true
   Returns: 2 routes
   ```

4. Combined:
   ```
   ?overview=full&alternatives=true&geometries=geojson&steps=true
   Returns: 2 routes
   ```

## ❌ Parameter That Fails

❌ **`max_alternatives` parameter causes errors:**

```
?overview=full&alternatives=true&max_alternatives=3
Error: InvalidQuery - Query string malformed
```

The public OSRM server **does not accept** the `max_alternatives` parameter!

## What This Means for Your Code

### Current Issue in Your Code

Looking at `/Users/sahilkumarsharma/Desktop/EcoRoute2_Rebuilt/frontend/src/utils/api.js`:

```javascript
// Lines 168-171 - THIS CAUSES ERRORS!
if (distance <= 500) {
  params.alternatives = profile === 'driving' ? 'true' : 'false';
  params.max_alternatives = profile === 'driving' ? 3 : 0;  // ❌ This breaks it!
}
```

### Solution

**Remove `max_alternatives` parameter** - the public server will return alternatives (usually 2) without it.

**Fixed code:**

```javascript
// Only add alternatives for shorter routes
if (distance <= 500 && profile === 'driving') {
  params.alternatives = 'true';
  // Don't add max_alternatives - public server doesn't support it
}
```

## Test Results Summary

| Configuration | Routes Returned | Status |
|--------------|----------------|--------|
| No alternatives | 1 | ✅ Works |
| `alternatives=true` | 2 | ✅ Works |
| `alternatives=true` + `max_alternatives=3` | Error 400 | ❌ Fails |
| `alternatives=true` + `geometries=geojson` | 2 | ✅ Works |
| `alternatives=true` + `steps=true` | 2 | ✅ Works |

## Real Test Data

**Test Route:** Delhi to Gurgaon (~33km)

**Without alternatives:**
- Route 0: 33.70 km, 37 min

**With `alternatives=true`:**
- Route 0: 33.70 km, 37 min (primary)
- Route 1: 33.71 km, 42 min (alternative)

## Recommendations

### 1. Fix Your Code

Remove `max_alternatives` from OSRM requests:

```javascript
// In getMultipleRoutes function
const params = {
  overview: 'full',
  geometries: 'geojson',
  steps: 'true'
};

if (distance <= 500 && profile === 'driving') {
  params.alternatives = 'true';
  // Remove: params.max_alternatives = 3; ❌
}
```

### 2. Expected Behavior

After fixing:
- OSRM will return **1-2 routes** when `alternatives=true`
- The public server seems to default to **2 alternatives max** (can't control exact number)
- Your code will still work with multiple profiles as backup

### 3. Fallback Strategy

Your current fallback strategy (multiple profiles) is still valuable:
- OSRM alternatives: 1-2 routes ✅
- Different profiles (driving + cycling): +1-2 routes ✅
- Total: 2-4 routes for comparison ✅

## Conclusion

✅ **OSRM DOES return multiple routes!**

But your code has a bug - the `max_alternatives` parameter breaks it. Remove that parameter and alternatives will work perfectly.

The public server returns **2 routes** by default when alternatives are enabled (you can't control the exact number with `max_alternatives`).

