import React from 'react'
import Card1 from './components/Card1'
import Card2 from './components/Card2'
import Card3 from './components/Card3'
const App = () => {
  return (
    <div class="container">
      <h1 class="heading">How We Did It</h1>
      <div class="row">
        <div class="col-12 col-md-9 gap-20">
          <Card1/>
          <Card2/>
        </div>
        <div class="col-12 col-md-3">
          <Card3/>
        </div>
      </div>
    </div>
  )
}

export default App