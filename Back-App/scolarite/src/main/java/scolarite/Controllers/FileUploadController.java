package scolarite.Controllers;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import scolarite.responses.UploadResponse;
import scolarite.Services.FileStorageService;
// Restart Project

@RestController
@CrossOrigin("*")
public class FileUploadController {
	

	private final FileStorageService fileStorageService;
	public FileUploadController(FileStorageService fileStorageService) {
	    this.fileStorageService = fileStorageService;
	  }

	  @PostMapping("/upload")
	  public ResponseEntity<UploadResponse> uploadFile(
	      @RequestParam(name = "file", required = false) MultipartFile file,
	      @RequestParam("fullName") String fullName,
	      @RequestParam("dateOfBirth") String dateOfBirth
	  ) {
	      String fileName = fileStorageService.storeFile(file);

	      System.out.println("FullName :::: "+fullName+" Date "+dateOfBirth+" FilName::: "+file);
	      UploadResponse uploadResponse = new UploadResponse(fileName, fullName, dateOfBirth);
   System.out.println(" ***************** Name File : "+uploadResponse.getFileName());

	      return ResponseEntity.ok().body(uploadResponse);
	  }
}
