import React from 'react';
import { FaDownload, FaShareAlt } from 'react-icons/fa';
import { useParams } from 'react-router-dom';
import { useLocation} from 'react-router-dom';
import './InvitationPage.css';
import DevoteeNavbar from '../components/Navbar/DevoteeNavbar';

const InvitationPage = () => {
    // console.log("Invitation Image URL:", invite);
     const {invite} = useParams()
     console.log("Invitation Image URL from params:", invite);

     const location = useLocation();
    //  const navigate = useNavigate();
  
  // Retrieve the image URL from the state passed during navigation
  const imageUrl = location.state?.imageUrl;

  const handleDownload = async () => {
  try {
    // 1. Fetch the image data
    const response = await fetch(imageUrl);
    const blob = await response.blob();

    // 2. Create a local URL for the binary data
    const url = window.URL.createObjectURL(blob);
    
    // 3. Create the hidden link and trigger download
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Shree_Mahavishnu_Temple_Invitation.jpg';
    document.body.appendChild(link);
    link.click();

    // 4. Cleanup: remove the link and revoke the local URL
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Download failed:", error);
    // Fallback: Open in new tab if fetch fails
    window.open(imageUrl, '_blank');
  }
};
   

  return (
    <>
    <DevoteeNavbar />
    <div className="invitation-page-container">
      <div className="divine-frame-outer">
        <div className="divine-frame-inner">
          {/* Decorative Corner Elements */}
          <div className="corner top-left"></div>
          <div className="corner top-right"></div>
          <div className="corner bottom-left"></div>
          <div className="corner bottom-right"></div>
          
          <img 
            src={imageUrl}
            alt="Sacred Invitation" 
            className="invitation-image" 
          />
        </div>
      </div>

      <div className="invitation-actions">
        <button onClick={handleDownload} className="action-btn download">
          <FaDownload /> Save Invitation
        </button>

        <button className="action-btn share">
          <FaShareAlt /> Share
        </button>
        
      </div>
    </div>
    </>
  );
};

export default InvitationPage;