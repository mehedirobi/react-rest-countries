
import './Loading.css';

const Loading = () => {
    return (
        <div className="loading-container" role="status">
            <div className="loading-spinner"></div>

            <h2>Loading Countries</h2>

            <p>Please wait while we fetch the countries...</p>

            <span className="sr-only">
                Loading countries, please wait.
            </span>
        </div>
    );
};

export default Loading;
