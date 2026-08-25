import React from "react";
import {
    BrowserRouter as Router,
    Switch,
    Route,
    Link
} from "react-router-dom";
import Form from "./Form";
import FormRef from "./FormRef";
import FormState from "./FormState";
import "../styles/App.css";


const App = () => {
    return (
        <Router>
            <nav>
                <ul>
                    <li>
                        <Link id="form-link" to="/">
                            Form (Section 1)
                        </Link>
                    </li>
                    <li>
                        <Link id="form-ref-link" to="/form-ref">
                            Form Ref (Section 2)
                        </Link>
                    </li>
                    <li>
                        <Link id="form-state-link" to="/form-state">
                            Form State (Section 3)
                        </Link>
                    </li>
                </ul>
            </nav>
            <Switch>
                <Route exact path="/" component={Form} />
                <Route path="/form-ref" component={FormRef} />
                <Route path="/form-state" component={FormState} />
            </Switch>
        </Router>
    );
};

export default App;