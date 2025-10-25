import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import CreateMeeting from './components/meetings/CreateMeeting';
import MeetingList from './components/meetings/MeetingList';
import MeetingStatus from './components/meetings/MeetingStatus';
import NotificationList from './components/notifications/NotificationList';
import MeetingReports from './components/reports/MeetingReports';

const App = () => {
    return (
        <Router>
            <Switch>
                <Route path="/login" component={Login} />
                <Route path="/register" component={Register} />
                <Route path="/create-meeting" component={CreateMeeting} />
                <Route path="/meetings" component={MeetingList} />
                <Route path="/meeting-status/:id" component={MeetingStatus} />
                <Route path="/notifications" component={NotificationList} />
                <Route path="/reports" component={MeetingReports} />
                <Route path="/" exact component={Login} />
            </Switch>
        </Router>
    );
};

export default App;