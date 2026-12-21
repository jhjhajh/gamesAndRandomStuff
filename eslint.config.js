import globals from 'globals'

// Only rules that catch real bugs. The game code is compact on purpose,
// so style rules stay off.
export default [
  {ignores:['dist/**','games/*/three.js','playwright-report/**','test-results/**']},
  {
    files:['**/*.js','**/*.mjs'],
    languageOptions:{ecmaVersion:2024,sourceType:'module',globals:{...globals.browser,...globals.node}},
    rules:{
      'no-undef':'error','no-dupe-keys':'error','no-unreachable':'error','no-redeclare':'error',
      'no-const-assign':'error','no-self-assign':'error','no-dupe-else-if':'error','no-unused-vars':['error',{args:'none',caughtErrors:'none',varsIgnorePattern:'^_'}]
    }
  }
]
