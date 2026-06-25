import { Link } from 'react-router-dom';

export function HomeIndex() {
    return (
        <div>
            <h1 className="display-4">Welcome</h1>
            <p>Learn about <a href="https://learn.microsoft.com/aspnet/core">building Web apps with ASP.NET Core</a> (but now in React!).</p>
        </div>
    );
}

export function HomePrivacy() {
    return (
        <div>
            <h1>Privacy Policy</h1>
            <p>Use this page to detail your site's privacy policy.</p>
        </div>
    );
}
